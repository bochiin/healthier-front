<script setup>
import UserDescription from '../components/UserDescription.vue';
import { NH3, NSpace, NAvatar, NText, NButton, NImage } from 'naive-ui';
import avatar1 from '../assets/imgs/avatar1.png'
import grafico from '../assets/imgs/eletrocardiograma.png'
import { MailOutline } from '@vicons/ionicons5';
import { h } from 'vue';


function renderIcon() {
    return h(MailOutline)
}

</script>
<template>
    <UserDescription />
    <n-space vertical class="monitoramento" style="width: fit-content;">
        <n-h3>Monitoramento do paciente</n-h3>
        <n-space align="center" style="padding-left: 20px;">
            <n-avatar
                round
                :size="48"
                :src="avatar1"
            />
            <n-text strong style="font-size: large;">
                Leticia Guimarães
            </n-text>
            <n-button :render-icon="renderIcon" circle color="#134880"></n-button>
        </n-space>
        <n-space vertical style="padding-left: 100px;">
            <n-text depth="1">
                Idade: 43 anos
                <br/>
                Paciente monitorado a 3 anos e 5 meses
            </n-text>      
        </n-space>
        <n-image
            width="900"
            :src="grafico"
        />
    
        <n-space vertical align="end">
            <n-button color="#134880" block size="large">
                Baixar relátorio
            </n-button>
        </n-space>
       
    </n-space>   
</template>

<style>
    .monitoramento {
        padding-left: 3%;
    }
</style>