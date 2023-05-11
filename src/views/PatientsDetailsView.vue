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

<script>
    import Dygraph from 'dygraphs';

    function getFormatedData(dataArray) {
        var r = "date,rate\n";
        for (var i = 0; i < dataArray.length; i++) {
            r += dataArray[i].date;		      
            r += "," + dataArray[i].rate;
            r += "\n";
        }
        console.log(r)
        return r;
    }

    Dygraph.onDOMready(function onDOMready() {

        fetch("http://localhost:8080/api/getLast5MinutesECGRecord?" + new URLSearchParams({email: JSON.parse(localStorage.getItem("user"))['email']}),{
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + JSON.parse(localStorage.getItem("user"))['token'],
            }
        }).then(function (response) {
            return response.json();
        }).then(function (data) {
            g = new Dygraph(
                document.getElementById("graphdiv"),
                getFormatedData(data),
                {
                    title: 'Titulo', 
                    width: 1100,
                 }
            );

        }).catch(function (err) {
            console.log('Fetch Error :-S', err);
        });


    });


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
        <div id="graphdiv"></div>
    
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