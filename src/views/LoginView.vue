<template>
    <img :src="logo" class="logo"/>
    <div class="form">
        <n-form ref="formRef"
            :model="formModel"
            :rules="rules"
            size="large"
            label-placement="top">

            <n-grid :span="24" :x-gap="24" y-gap="12">
                <n-form-item-gi :span="24" label="E-mail" path="email">
                    <n-input v-model:value="formModel.email" placeholder="Insira seu email" />
                </n-form-item-gi>

                <n-form-item-gi :span="24" label="Senha" path="password">
                    <n-input v-model:value="formModel.password" placeholder="Insira sua senha" type="password"/>
                </n-form-item-gi>

                <n-gi span="24" style="margin-top: 20px;">
                    <n-button type="success" color="#134880" size="medium" :block="true" @click="submitForm">
                        Login
                    </n-button>
                    <n-space justify="center" style="margin-top: 20px;">
                        <n-text depth="1">
                            Não tem uma conta? <a href="#">Cadastre-se</a>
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
    import { useUserStore } from '../stores/user.store';

    const formRef = ref(null)
    const message = useMessage();
    const userStore = useUserStore()


    let formModel = ref({
        email: null,
        password: null,
    })

    const rules = {
        email: {
            required: true,
            message: "Por favor insira seu email",
            trigger: "blur"
        },
        password: {
            required: true,
            message: "Por favor insira a senha",
            trigger: "blur"
        }
    }

    function submitForm(e) {
        e.preventDefault()

        formRef.value?.validate(async (errors) => {

            if(errors) {
                message.error("Campos Inválidos!")
                return
            }

                

            let json = JSON.stringify(
                {
                    name: null,
                    surname: null,
                    email: formModel.value.email,
                    password: formModel.value.confirmPassword
                }
            )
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