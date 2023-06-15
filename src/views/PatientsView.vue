<script setup>
import { NCard, NSpace, NInput, NIcon, NSelect, NList, NListItem, NAvatar, NText, NButton } from 'naive-ui'
import { SearchOutline } from "@vicons/ionicons5";
import { onMounted, ref } from 'vue';
import avatarPatient from '../assets/imgs/ic_user_default_patient.png'
import UserDescription from '../components/UserDescription.vue';
import { useRouter } from 'vue-router';
import { useAssociationDoctorPatientStore } from '../stores/associationDoctorPatient.store';
import { useAuthStore } from '../stores/auth.store';
import { getAge } from '../helpers/helperFunctions'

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
const authStore = useAuthStore()
const associationDoctorPatientStore = useAssociationDoctorPatientStore()
const patients = ref([]);

function consultPatient(id) {
    route.push("/patientDetail/" + id)
}

onMounted(async () => {
    let associactions = await associationDoctorPatientStore.findAllAssociations(authStore.user.id)

    patients.value = associactions.map(association => association.patient)

})

</script>

<template>
    
    <UserDescription />
    <n-space vertical size="large" class="card-pacientes">
        <n-card size="huge" >
            <n-space justify="end">
                <n-select v-model:value="select" :options="options" style="width: 200px;" placeholder="Filtros" />
                <n-input placeholder="">
                    <template #prefix>
                        <n-icon :component="SearchOutline" />
                    </template>
                </n-input>
            </n-space>

            <br/>
            <n-list hoverable clickable bordered>
                <n-list-item v-for="patient of patients" :key="patient.id">
                    <n-space align="center" justify="space-between">
                        <n-avatar
                        round
                        :size="48"
                        :src="avatarPatient"
                        />

                        <n-space>
                            <n-text strong>
                                {{ patient.name + " " + patient.surname }}
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-text depth="3">
                                {{ getAge(patient.dateOfBirth) }}
                            </n-text>                            
                        </n-space>

                        <n-space>
                            <n-button type="success" color="#134880" size="medium" style="width: 200px;" @click="consultPatient(patient.id)">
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