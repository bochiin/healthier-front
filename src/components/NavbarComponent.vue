<template>
    <n-layout-sider bordered collapse-mode="width" :collapsed-width="64" :width="240" :collapsed="collapsed"
        show-trigger @collapse="collapsed = true" @expand="collapsed = false">
        <n-menu v-model:value="activeKey" :collapsed="collapsed" :collapsed-width="64" :collapsed-icon-size="22"
            :options="menuOptions" :theme-overrides="themeOverrides" />
    </n-layout-sider>  
</template>
  
<script setup>
import { h, ref } from "vue";
import { NIcon } from "naive-ui";
import { HomeOutline, AnalyticsOutline, ChatbubblesOutline, SettingsOutline, ExitOutline } from "@vicons/ionicons5";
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

const menuOptions = [
    {
        label: () => h(
            RouterLink, {
                to: '/'
            },
            { default: () => 'Home'}
        ),
        key: "home",
        icon: renderIcon(HomeOutline)
    },
    {
        label: "Estatísticas",
        key: "statistics",
        icon: renderIcon(AnalyticsOutline)
    },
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

</script>
