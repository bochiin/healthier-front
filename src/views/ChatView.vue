<script setup>
    import { NSpace, NLayout, NInput, NLayoutSider, NH3, NList, NListItem, NText, NAvatar, NLayoutFooter, NButton, NScrollbar, NCard } from 'naive-ui'
    import { SendOutline } from '@vicons/ionicons5';
    import avatar1 from '../assets/imgs/ic_user_default_patient.png'

    import { h, onMounted, ref } from 'vue';
    import { useAuthStore } from '../stores/auth.store';
    import { useMessageStore } from '../stores/message.store';
    import { useAssociationDoctorPatientStore } from '../stores/associationDoctorPatient.store';
    import SockJS from 'sockjs-client'
    import Stomp from 'webstomp-client'

    let authStore = useAuthStore();
    const associationDoctorPatientStore = useAssociationDoctorPatientStore()
    let messageStore = useMessageStore()
    let users = ref([]);
    let search = ref(null)
    let user = ref(null)
    let currentChat = ref()
    let inputMessage = ref()
    let blockButton = ref(false)

    let stompClient;

    let mapChatLastMessage = new Map()

    onMounted(async () => {
        let associactions = await associationDoctorPatientStore.findAllAssociations(authStore.user.id)

        let patients = associactions.map(association => association.patient)

        for(let user of patients) {
            let chat = await messageStore.findChatByIdsUsers(authStore.user.id, user.id)
        
            if(!chat)
                mapChatLastMessage.set(user.id, "")
            else {
                if(chat.messages.length > 0) {
                    mapChatLastMessage.set(user.id, chat.messages[chat.messages.length - 1].message)
                } else {
                    mapChatLastMessage.set(user.id, "")
                }
            }   
        }

        users.value = patients
    
        let socket = new SockJS("http://localhost:8080/ws");

        stompClient = Stomp.over(socket)
        stompClient.connect({ username: authStore.user.email}, function() {
            stompClient.subscribe('/chat/messages/' + authStore.user.email, function(message) {
                let data = JSON.parse(message.body)

                currentChat.value.messages.push(data)
            })
        })

        window.addEventListener('beforeunload', () => socket.disconnect())
    })

    function renderIcon() {
        return h(SendOutline)
    }

    async function selectUser(userChat) {
        let chat = await messageStore.findChatByIdsUsers(authStore.user.id, userChat.id)
    
        if(!chat) {
            chat = createChat(userChat)
            await messageStore.createChat(chat)
        }

        let messagesSorted = chat.messages.sort((a, b) => a.id - b.id)
        chat.messages = messagesSorted
        console.log(messagesSorted)

        currentChat.value = chat
        user.value = userChat
    }


    function getJustifyContent(userMessage) {
        return userMessage.id == authStore.user.id ? "end" : "start"
    }
    
    function createChat(user) {
        let doctor = {
            id: authStore.user.id,
            type: 'doctor'
        }
        
        let chat = {
            doctor,
            pacient: user,
            messages: []
        }

    
        return chat
    }

    async function sendMessage() {        
        let message = {
            userSent : {
                id: authStore.user.id,
                type: 'doctor'
            },
            content: inputMessage.value,
            chat: {
                id: currentChat.value.id
            },
            timeSent: new Date()
        }

        blockButton.value = true

        stompClient.send("/app/sendMessage/" + currentChat.value.pacient.email, JSON.stringify(message))
        
        blockButton.value = false

        currentChat.value.messages.push(message)
        inputMessage.value = ""

    }


</script>
<template>
<n-layout style="height: 100%">
    <n-layout position="absolute" has-sider>
      <n-layout-sider
        content-style="padding: 24px;"
        bordered
      >
        <n-input v-model:value="search" type="text" placeholder="Buscar" />

        <n-h3>Chat</n-h3>

        <n-list hoverable clickable bordered>
            <n-list-item v-for="user of users" v-bind:key="user.id" v-on:click="selectUser(user)">
                <n-space align="center" justify="start">
                    <n-avatar
                        round
                        :size="42"
                        :src="avatar1"
                    />
                    <n-space vertical>
                        <n-text strong>
                            {{ user.name + " " + user.surname }}
                        </n-text> 
                        <n-text depth="2">
                            {{ mapChatLastMessage.get(user.id) }}
                        </n-text>                           
                    </n-space>
                </n-space>
            </n-list-item>
        </n-list>
      </n-layout-sider>
      <n-layout style="background-color: #F3F3F3;" v-if="user != null">
        
        <n-space style="background-color: white;padding: 20px;">
            <n-h3 style="margin: 0;">
                {{ user.name + " " + user.surname}}

            </n-h3>
        </n-space>
       
        <n-scrollbar style="max-height: 90%; max-width: 60%; margin-left: 180px; margin-right: 180px; margin-top: 30px;" >
            <n-space v-for="message of currentChat.messages" v-bind:key="message.id" :justify="getJustifyContent(message.userSent)">
                <n-card>

                    {{ message.content }}
                </n-card>
            </n-space>
        </n-scrollbar>
    
        <n-layout-footer style="bottom: 0; background-color: #F3F3F3; padding: 10px;" position="absolute" >
            <n-space :wrap-item="false" >
                <n-input type="text" placeholder="Mensagem"  style="width: 80%;" v-model:value="inputMessage"/>
                <n-button type="info" color="#134880" :loading="blockButton" :render-icon="renderIcon" :disabled="blockButton" @click="sendMessage"></n-button>
            </n-space>
        </n-layout-footer>

      </n-layout>
    </n-layout>

  </n-layout>
</template>

<style scoped>

.n-layout-sider {
    background: #F7FAFE;
}

.messages {
    margin: 40%;
}
</style>