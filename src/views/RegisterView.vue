<template>
    <img :src="logo" class="logo"/>
    <div class="form">
        <n-form ref="formRef"
            :model="formModel"
            :rules="rules"
            size="medium"
            label-placement="top">

            <n-grid :span="24" :x-gap="24" y-gap="12">
                <n-form-item-gi :span="12" label="Nome" path="name">
                    <n-input v-model:value="formModel.name" placeholder="Insira seu nome" />
                </n-form-item-gi>

                <n-form-item-gi :span="12" label="Sobrenome" path="surname">
                    <n-input v-model:value="formModel.surname" placeholder="Insira seu sobrenome" />
                </n-form-item-gi>

                <n-form-item-gi :span="24" label="E-mail" path="email">
                    <n-input v-model:value="formModel.email" placeholder="Insira seu email" />
                </n-form-item-gi>

                <n-form-item-gi :span="24" label="Senha" path="password">
                    <n-input v-model:value="formModel.password" placeholder="Insira sua senha" type="password"/>
                </n-form-item-gi>


                <n-form-item-gi :span="24" label="Confirmação de senha" path="confirmPassword">
                    <n-space vertical>
                        <n-input v-model:value="formModel.confirmPassword" placeholder="Insira a senha novamente" type="password"/>
                        <n-text depth="3">
                            A senha deve conter no mínimo 8 caracteres e ter no mínimo uma letra maíuscula, minúscula e um caractere especial.
                        </n-text>    
                    </n-space>
                </n-form-item-gi>
     
                <n-gi span="24" style="margin-top: 20px;">
                    <n-button type="success" color="#134880" size="medium" :block="true" @click="submitForm">
                        Cadastrar
                    </n-button>
                    <n-space justify="center" style="margin-top: 20px;">
                        <n-text depth="1">
                            Já tem uma conta? <router-link to="/login">Realize Login</router-link>
                        </n-text>
                    </n-space>
                </n-gi>

            </n-grid>
        </n-form>
    </div>
    
</template>
<script setup>
    import { NForm, NGrid, NGi, NFormItemGi, NInput, NButton, NSpace, NText, useMessage } from 'naive-ui' 
    import logo from '../assets/imgs/logo_nome_azul.svg'
    import { ref } from 'vue';
    import { useUserStore }  from '../stores/user.store';

    const formRef = ref(null)
    const message = useMessage();

    let formModel = ref({
        name: null,
        surname: null,
        email: null,
        password: null,
        confirmPassword: null
    })

    const rules = {
        name: {
            required: true,
            message: "Por favor insira seu nome",
            trigger: "blur"
        },
        surname: {
            required: true,
            message: "Por favor insira seu sobrenome",
            trigger: "blur"
        },
        email: {
            required: true,
            message: "Por favor insira seu email",
            trigger: "blur"
        },
        password: {
            required: true,
            message: "Por favor insira a senha",
            trigger: "blur"
        },
        confirmPassword: {
            required: true,
            message: "Por favor confirme a senha",
            trigger: "blur"
        },   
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
                    name: formModel.value.name,
                    surname: formModel.value.surname,
                    email: formModel.value.email,
                    password: formModel.value.password
            }


            let userStore = useUserStore();

            let response = await userStore.register(user);


            if(!Object.keys(response).includes("email") && !response.ok) {
                console.log("Aqui")
                message.create(response == "" || response instanceof Error ? "Erro ao cadastrar o usuário" : response) 
                return
            }
                
            console.log("Aqui 2")
            message.success("Cadastrado com sucesso.")     
        })
    }

</script>

<style>

    .logo {
        text-align: center;
    }

    .form {
        margin-top: 50px;
        text-align: start;
    }

</style>