<template>
    <n-layout-sider bordered collapse-mode="width" :collapsed-width="64" :width="280" :collapsed="collapsed"
        show-trigger @collapse="collapsed = true" @expand="collapsed = false">
        <n-menu v-model:value="activeKey" :collapsed="collapsed" :collapsed-width="64" :collapsed-icon-size="22"
            :options="getMenuOptions()" :theme-overrides="themeOverrides" />
    </n-layout-sider>  
</template>
  
<script setup>
import { h, ref } from "vue";
import { NIcon } from "naive-ui";
import { HomeOutline, ChatbubblesOutline, SettingsOutline, ExitOutline, MedicalOutline, MedkitOutline, AnalyticsOutline } from "@vicons/ionicons5";
import { NMenu, NLayoutSider } from "naive-ui";
import { useAuthStore } from "../stores/auth.store";
import { RouterLink } from "vue-router";

const authStore = useAuthStore();
const activeKey = ref(null)
const collapsed = ref(true)

const themeOverrides = {
    itemTextColorActive: '#FFFFFF',
    itemColorActive: '#134880',
    itemIconColorActive: '#FFFFFF',
    itemTextColorActiveHover: '#FFFFFF',
    itemColorActiveHover: '#134880',
    itemIconColorActiveHover: '#FFFFFF',
    itemColorActiveCollapsed: '#134880'

}

const menuOptionsAdmin = [
    {
        label: () => h(
            RouterLink, {
                to: '/doctors'
            },
            { default: () => 'Gerenciar Médicos'}
        ),
        key: "doctors",
        icon: renderIcon(MedicalOutline)
    },
    {
        label: () => h(
            RouterLink, {
                to: '/association'
            },
            { default: () => 'Associar médico ao paciente'}
        ),
        key: "association_doctor_patient",
        icon: renderIcon(MedkitOutline)
    },
    {
        label: () => h(
            "a",
            {
                onClick: authStore.logout
            },
            "Sair"
        ),
        key: "logout",
        icon: renderIcon(ExitOutline)
    }
];


const menuOptions = [
    {
        label: () => h(
            RouterLink, {
                to: '/'
            },
            { default: () => 'Médicos'}
        ),
        key: "home",
        icon: renderIcon(HomeOutline)
    },
    // {
    //     label: "Estatísticas",
    //     key: "statistics",
    //     icon: renderIcon(AnalyticsOutline)
    // },
    {
        label: () => h(
            RouterLink, {
                to: '/chat'
            },
            { default: () => 'Chat' }
        ),
        key: "chat",
        icon: renderIcon(ChatbubblesOutline)
    },
    {
        label: 'Configurações',
        key: "settings",
        icon: renderIcon(SettingsOutline)
    },
    {
        label: () => h(
            "a",
            {
                onClick: authStore.logout
            },
            "Sair"
        ),
        key: "logout",
        icon: renderIcon(ExitOutline)
    }
];

function renderIcon(icon) {
    return () => h(NIcon, null, { default: () => h(icon) });
}

function getMenuOptions() {
    return authStore.user.type == 'DOCTOR' ? menuOptions : menuOptionsAdmin
}

</script>
