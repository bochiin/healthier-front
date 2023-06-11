<script setup>
    import { onMounted, ref } from 'vue';
    import { useDoctorStore } from '../stores/doctor.store';
    import { NSpace, NCard, NForm, NGrid, NFormItemGi, NSelect, NGi, NButton, useMessage, NDataTable, NH3 } from 'naive-ui';
    import UserDescription from '../components/UserDescription.vue';
    import { usePatientStore } from '../stores/patients.store';
    import { useAssociationDoctorPatientStore } from '../stores/associationDoctorPatient.store'

    const optionsDoctor = ref();
    const optionsPatient = ref();
    const message = useMessage();
    const formRef = ref()
    const formModel = ref({
        doctor: null,
        patient: null
    })

    const doctorStore = useDoctorStore();
    const patientStore = usePatientStore();
    const associationDoctorPatientStore = useAssociationDoctorPatientStore()
    const associations = ref([])
    const createColumns = ({ inactivate }) => {
        return [
            {
                title: "Médico",
                key: "doctor.name"
            },
            {
                title: "Paciente",
                key: 'patient.name'
            }, 
            // {
            //     title: "Ativo",
            //     key: "activate",
            //     render(row) {
            //         return h(
            //             NSwitch,
            //             {
            //                 value: row.ativo,
            //                 onUpdateValue: () => inactivate(row),
            //                 railStyle: ({ focused, checked}) => {
            //                     const style = {};

            //                     if(checked) {
            //                         style.background = "#134880";
            //                     }

            //                     return style
            //                 }
            //             },
            //             { default: () => 'Ativo'}
            //         )
            //     }
            // }
        ]
    }


    const columns = createColumns({
        inactivate: () => {}
    })

    const rules = {
        doctor: {
            required: true,
            message: "Por favor escolha um médico",
            trigger: "blur"
        },
        patients: {
            required: true,
            message: "Por favor escolha um paciente",
            trigger: "blur"
        }  
    }

    onMounted(async () => {
        let doctors = await doctorStore.findAllDoctors();
        let patients = await patientStore.findAllPatients();

        optionsDoctor.value = doctors.filter(doctor => doctor.ativo)
            .map(doctor => {
                let label =  doctor.name + " " + doctor.surname
                return { label, value: doctor.id}
            })
        
        optionsPatient.value = patients.filter(patient => patient.ativo)
            .map(patient => {
                let label = patient.name +  " " + patient.surname
                return { label, value: patient.id }
            })

        associations.value = await associationDoctorPatientStore.findAllAssociations();
    }) 


    function asssociate(e) {
        e.preventDefault()

        formRef.value?.validate(async (errors) => {
            if(errors) {
                message.error("Campos Inválidos")
                return
            }

            let association = {
                doctor: {
                    id: formModel.value.doctor
                },
                patient: {
                    id: formModel.value.patient
                }
            }
            
            let associationSaved = await associationDoctorPatientStore.associate(association)

            console.log(associationSaved)

            associations.value.push(associationSaved)

            message.success("Associação realizada com sucesso.")
        })
    }
</script>
 
<template>
    <UserDescription />
    <n-space vertical class="card-form">
        <n-card title='Associação Médico/Paciente' style="padding: 30px 30px 30px 30px;">
            <n-form ref="formRef"
                :model="formModel"
                size="medium"
                :rules="rules"
                label-placement="top">

                <n-grid :span="24" :x-gap="24" y-gap="12">
                    <n-form-item-gi :span="12" label="Médico" path="name">
                        <n-select filterable v-model:value="formModel.doctor" :options="optionsDoctor"></n-select>
                    </n-form-item-gi>

                    <n-form-item-gi :span="12" label="Paciente" path="name">
                        <n-select filterable v-model:value="formModel.patient" :options="optionsPatient"></n-select>
                    </n-form-item-gi>
                
                    <n-gi span="24" style="margin-top: 20px;">
                        <n-button type="success" color="#134880" size="medium" :block="true" @click="asssociate">
                            Associar
                        </n-button>
                    </n-gi>

                </n-grid>
            </n-form>

            <n-h3>Associações</n-h3>

            <n-data-table
                :columns="columns"
                :data="associations"
                :pagination="false"
                :bordered="true"
            />

        </n-card>  
    </n-space>
</template>

<style>
     .card-form {
        padding: 5% 10% 10% 10%;
    }
</style>