<template>
    <n-space vertical class="card-doctors">
        <n-card :title="props.userEdit ? 'Editar Médico' : 'Novo médico'" style="padding: 30px 30px 30px 30px;">
            <n-form ref="formRef"
                :model="formModel"
                :rules="getRules()"
                size="medium"
                label-placement="top">

                <n-grid :span="24" :x-gap="24" y-gap="12">
                    <n-form-item-gi :span="12" label="Nome" path="name">
                        <n-input v-model:value="formModel.name" placeholder="Insira o nome" />
                    </n-form-item-gi>

                    <n-form-item-gi :span="12" label="Sobrenome" path="surname">
                        <n-input v-model:value="formModel.surname" placeholder="Insira o sobrenome" />
                    </n-form-item-gi>

                    <n-form-item-gi :span="18" label="E-mail" path="email">
                        <n-input v-model:value="formModel.email" placeholder="Insira o email" />
                    </n-form-item-gi>

                    <n-form-item-gi :span="6" label="CRM" path="email">
                        <n-input v-model:value="formModel.crm" placeholder="Insira o CRM" />
                    </n-form-item-gi>

                    <n-form-item-gi :span="24" label="Senha" path="password">
                        <n-input v-model:value="formModel.password" placeholder="Insira uma senha" type="password" :disabled="disablePassword"/>
                    </n-form-item-gi>

                    <n-form-item-gi :span="24" label="Confirmação de senha" path="confirmPassword">
                        <n-space vertical style="width: 100%;">
                            <n-input v-model:value="formModel.confirmPassword" placeholder="Insira a senha novamente" type="password" style="width: 100%;" :disabled="disablePassword"/>
                            <n-text depth="3">
                                A senha deve conter no mínimo 8 caracteres e ter no mínimo uma letra maíuscula, minúscula e um caractere especial.
                            </n-text>    
                        </n-space>
                    </n-form-item-gi>
        
                    <n-gi span="24" style="margin-top: 20px;">
                        <n-button type="success" color="#134880" size="medium" :block="true" @click="submitForm">
                            {{ userEdit ? "Editar" : "Cadastrar" }}
                        </n-button>
                    </n-gi>

                </n-grid>
            </n-form>
        </n-card>  
    </n-space>
</template>
<script setup>
    import { NForm, NGrid, NGi, NFormItemGi, NInput, NButton, NSpace, NText, useMessage, NCard} from 'naive-ui' 
    import { onMounted, ref } from 'vue';
    import { useUserStore }  from '../stores/user.store';
    import { useRouter } from 'vue-router';
    import { useDoctorStore } from '../stores/doctor.store';

    const formRef = ref(null)
    const message = useMessage();
    const router = useRouter();
    const doctorStore = useDoctorStore()
    const disablePassword = ref(!isNaN(props.userEdit))

    const props = defineProps({
        userEdit: {
            type: Number,
            required: false
        }
    })

    onMounted(async () => {
        if(props.userEdit) {
            let doctor = await doctorStore.findDoctorById(props.userEdit)

            formModel.value.name = doctor.name,
            formModel.value.email = doctor.email,
            formModel.value.crm = doctor.crm,
            formModel.value.surname = doctor.surname
            
            rules.password = {}
            rules.confirmPassword = {}
        }
    })

    let formModel = ref({
        name: null,
        surname: null,
        email: null,
        crm: null,
        password: null,
        confirmPassword: null
    })


    const rulesEdit = {
        name: {
            required: true,
            message: "Por favor insira o nome do médico",
            trigger: "blur"
        },
        surname: {
            required: true,
            message: "Por favor insira o sobrenome do médico",
            trigger: "blur"
        },
        email: {
            required: true,
            message: "Por favor insira o email do médico",
            trigger: "blur"
        },
        crm: {
            required: true,
            message: "Por favor insira o CRM do médico"
        },
    }


    const rules = {
        name: {
            required: true,
            message: "Por favor insira o nome do médico",
            trigger: "blur"
        },
        surname: {
            required: true,
            message: "Por favor insira o sobrenome do médico",
            trigger: "blur"
        },
        email: {
            required: true,
            message: "Por favor insira o email do médico",
            trigger: "blur"
        },
        crm: {
            required: true,
            message: "Por favor insira o CRM do médico"
        },
        password: {
            required: true,
            message: "Por favor insira uma senha",
            trigger: "blur"
        },
        confirmPassword: {
            required: true,
            message: "Por favor confirme a senha",
            trigger: "blur"
        },   
    }

    function getRules() {
        return props.userEdit ? rulesEdit : rules
    }

    function submitForm(e) {
        e.preventDefault()

        formRef.value?.validate(async (errors) => {

            if(errors) {
                message.error("Campos Inválidos!")
                return
            }

            let password = formModel.value.confirmPassword
            let confirmPassword = formModel.value.confirmPassword

            if(password != confirmPassword) {
                message.error("As senhas não coincidem")
                return
            }
                

            let user = {
                id: props.userEdit,
                name: formModel.value.name,
                surname: formModel.value.surname,
                email: formModel.value.email,
                password: formModel.value.password,
                type: 'doctor', 
                crm: formModel.value.crm
            }


            let userStore = useUserStore();

            let response;
            if(!props.userEdit) {
                await userStore.register(user);
            } else{
                await doctorStore.editDoctor(user)
            }
            
            if(response != null 
                && !Object.keys(response).includes("email") 
                && !response.ok) {
                message.create(response == "" || response instanceof Error ? "Erro ao cadastrar o usuário" : response) 
                return
            }
                

            router.push("/doctors")
        })
    }

</script>

<style>
    .card-doctors {
        padding: 5% 10% 10% 10%;
    }
</style>