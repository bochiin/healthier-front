<script setup>
    import { NSpace, NLayout, NInput, NLayoutSider, NH3, NList, NListItem, NText, NAvatar, NLayoutFooter, NButton, NScrollbar, NCard } from 'naive-ui'
    import { SendOutline } from '@vicons/ionicons5';
    import avatar1 from '../assets/imgs/avatar1.png'
    import { h } from 'vue';

    function renderIcon() {
        return h(SendOutline)
    }

</script>
<template>
<n-layout style="height: 100%">
    <n-layout position="absolute" has-sider>
      <n-layout-sider
        content-style="padding: 24px;"
        bordered
      >
        <n-h3>Chat</n-h3>

        <n-list hoverable clickable bordered>
            <n-list-item>
                <n-space align="center" justify="space-between">
                    <n-avatar
                        round
                        :size="42"
                        :src="avatar1"
                    />

                    <n-space vertical>
                        <n-text strong>
                            Leticia Guimarães
                        </n-text> 
                        <n-text depth="2">
                            Bom dia
                        </n-text>                           
                    </n-space>
                </n-space>
            </n-list-item>
        </n-list>
      </n-layout-sider>
      <n-layout style="background-color: #F3F3F3;">
        
        <n-space style="background-color: white;padding: 20px;">
            <n-h3 style="margin: 0;">
                Leticia Guimarães
            </n-h3>
        </n-space>
       
        <n-scrollbar style="max-height: 90%; max-width: 60%; margin-left: 180px; margin-right: 180px; margin-top: 30px;" >
            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>
            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>
            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>
            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>
            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="start">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>

            <n-space justify="end">
                <n-card>
                    Bom dia
                </n-card>
            </n-space>
            

        </n-scrollbar>
    
        <n-layout-footer style="bottom: 0; background-color: #F3F3F3; padding: 30px;" position="absolute" >
            <n-space :wrap-item="false" >
                <n-input type="text" placeholder="Mensagem"  style="width: 80%;"/>
                <n-button type="info" color="#134880" :render-icon="renderIcon"></n-button>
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