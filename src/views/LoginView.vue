<template>
    <img :src="logo" class="logo"/>
        <div class="form">
            <n-form :ref="formRef"
            :model="formModel"
            :rules="rules"
            size="medium"
            label-placement="top">

            <n-grid :span="24" :x-gap="24">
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
                    <n-input v-model:value="formModel.confirmPassword" placeholder="Insira a senha novamente" type="password"/>
                </n-form-item-gi>
     
                <n-gi span="24" style="margin-top: 20px;">
                    <n-button type="success" color="#134880" size="medium" :block="true">
                        Cadastrar
                    </n-button>
                </n-gi>

            </n-grid>
        </n-form>
    </div>
    
</template>
<script setup>
    import { NForm, NGrid, NGi, NFormItemGi, NInput, NButton } from 'naive-ui' 
    import logo from '../assets/imgs/logo_nome_azul.svg'
    import { ref } from 'vue';

    const formRef = ref(null)
    
    let formModel = ref({
        name: null,
        surname: null,
        email: null,
        password: null,
        confirmPassword: null
    })

    const rules = {}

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