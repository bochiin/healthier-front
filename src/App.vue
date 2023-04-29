<script setup>
import AppProvider from './App-Provider.vue';
import { useAuthStore } from './stores/auth.store';
import NavbarComponent from './components/NavbarComponent.vue'
import { NLayout } from 'naive-ui'

const authStore = useAuthStore()

</script>

<template>
  <AppProvider>
    <div v-if="!authStore.user" class="login-register">
      <RouterView />
    </div>
    <div v-else class="app">
      <n-layout has-sider style="height: 100%;">
        <NavbarComponent />      
        <n-layout style="background-color: #F7FAFE;">
          <RouterView/>
        </n-layout>
      </n-layout>
    </div>
  </AppProvider>
</template>

<style scoped>
  .login-register {
    text-align: center;
    padding: 7% 30%;
  }
  
  .app {
    height: 100vh;
  }

</style>
