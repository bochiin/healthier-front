<script setup>
import { NCard, NSpace, NInput, NIcon, NSelect, NList, NListItem, NAvatar, NText, NButton } from 'naive-ui'
import { SearchOutline } from "@vicons/ionicons5";
import { ref } from 'vue';
import avatar1 from '../assets/imgs/avatar1.png'
import avatar2 from '../assets/imgs/avatar2.png'
import avatar3 from '../assets/imgs/avatar3.png'
import UserDescription from '../components/UserDescription.vue';
import { useRouter } from 'vue-router';

const options = [
    {
        label: "Teste 1",
        value: '1',
        disabled: true
    },
    {
        label: 'Teste 2',
        value: '2'
    },
    {
        label: 'Teste 3',
        value: '3'
    },
]

const select = ref(null)
const route = useRouter()

function consultPatient() {
    route.push("/patientDetail")
}

</script>

<template>
    
    <UserDescription />
    <n-space vertical size="large" class="card-pacientes">
        <n-card size="huge" >
            <n-space justify="end">
                <n-input placeholder="">
                    <template #prefix>
                        <n-icon :component="SearchOutline" />
                    </template>
                </n-input>
                <n-select v-model:value="select" :options="options" style="width: 200px;" placeholder="Filtros" />
            </n-space>

            <br/>
            <n-list hoverable clickable bordered>
                <n-list-item>
                    <n-space align="center" justify="space-between">
                        <n-avatar
                        round
                        :size="48"
                        :src="avatar1"
                        />

                        <n-space>
                            <n-text strong>
                                Leticia Guimarães
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-text depth="3">
                                43 anos
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-space>
                                <div id="circle"></div>
                                <n-text strong>
                                    Estável
                                </n-text>     
                            </n-space>                     
                        </n-space>

                        <n-space>
                            <n-button type="success" color="#134880" size="medium" style="width: 200px;" @click="consultPatient()">
                                Consultar
                            </n-button>                           
                        </n-space>
                    </n-space>
                   
                </n-list-item>
                <n-list-item>
                    <n-space align="center" justify="space-between">
                        <n-avatar
                        round
                        :size="48"
                        :src="avatar2"
                        />

                        <n-space>
                            <n-text strong>
                                Roberto Souza
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-text depth="3">
                                30 anos
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-space>
                                <div id="circle"></div>
                                <n-text strong>
                                    Estável
                                </n-text>     
                            </n-space>                     
                        </n-space>

                        <n-space>
                            <n-button type="success" color="#134880" size="medium" style="width: 200px;">
                                Consultar
                            </n-button>                           
                        </n-space>
                    </n-space>
                   
                </n-list-item>
                <n-list-item>
                    <n-space align="center" justify="space-between">
                        <n-avatar
                        round
                        :size="48"
                        :src="avatar3"
                        />

                        <n-space>
                            <n-text strong>
                                Márcio Nunes
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-text depth="3">
                                16 anos
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-space>
                                <div id="circle"></div>
                                <n-text strong>
                                    Estável
                                </n-text>     
                            </n-space>                     
                        </n-space>

                        <n-space>
                            <n-button type="success" color="#134880" size="medium" style="width: 200px;">
                                Consultar
                            </n-button>                           
                        </n-space>
                    </n-space>
                   
                </n-list-item>
            </n-list>
        </n-card>
    </n-space>
</template>

<style>
    .card-pacientes {
        padding: 5% 10% 10% 10%;
    }


    #circle {
        width: 18px;
        height: 18px;
        background: #58EC40;
        border-radius: 50%
    }
</style>