<script setup>
    import { NSpace, NAvatar, NText, NIcon, NDropdown, useMessage } from 'naive-ui';
    import avatar4 from '../assets/imgs/avatar4.png'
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

</script>

<template>
     <n-space align="center" justify="end" class="user-description">
        <n-icon size="20" :component="NotificationsOutline" />
        <n-avatar
            round
            :size="48"
            :src="avatar4"
        />
        <n-text v-if="authStore.user != null" strong>
            {{ authStore.user.name +  " " + authStore.user.surname }}
        </n-text>
        <n-dropdown trigger="click" :options="options" @select="handleSelect">
            <n-icon size="20" class="user-details" :component="ChevronDownOutline" />
        </n-dropdown>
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