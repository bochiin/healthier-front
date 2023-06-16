<script setup>
    import { NSpace, NAvatar, NText, NIcon, NDropdown, useMessage } from 'naive-ui';
    import avatarDoctor from '../assets/imgs/ic_user_default_doctor.png'
    import { ChevronDownOutline, NotificationsOutline } from '@vicons/ionicons5';
    import { useAuthStore } from '../stores/auth.store'

    let message = useMessage()

    const options = [
        {
          label: "Teste 1",
          key: "1",
          disabled: true
        },
        {
          label: "Teste 2",
          key: "2"
        }
    ]

    function handleSelect(key) {
        message.info(String(key));
    }

    const authStore = useAuthStore();

    function getUsername() {
        if(authStore.user.type != 'DOCTOR')
            return "Administrador"

        return authStore.user.name +  " " + authStore.user.surname
    }

</script>

<template>
     <n-space align="center" justify="end" class="user-description">
        <n-icon size="20" :component="NotificationsOutline" />
        <n-avatar
            round
            :size="48"
            :src="avatarDoctor"
        />
        <div v-if="authStore.user != null">
            <n-text strong>
                {{ getUsername() }}
            </n-text>
            <n-dropdown v-if="authStore.user.userType == 'DOCTOR'" trigger="click" :options="options" @select="handleSelect">
                <n-icon size="20" class="user-details" :component="ChevronDownOutline" />
            </n-dropdown>
        </div>
    </n-space>
</template>

<style>
    .user-description {
        padding: 40px 100px 0px 100px;
    }
    
    .user-details {
        cursor: pointer;
    }
</style>