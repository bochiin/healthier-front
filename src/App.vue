<script setup>
import { useRouter } from 'vue-router';
import AppProvider from './App-Provider.vue';
import { useAuthStore } from './stores/auth.store';
import Navbar from './components/Navbar.vue'
import { NLayout } from 'naive-ui'

const authStore = useAuthStore()
const router = useRouter();

/**
 * Use this for type hints under js file
 * @type import('naive-ui').GlobalThemeOverrides
 */
const themeOverrides = {
  InternalSelectMenu: {
    peers: {
      InternalSelection: {
        textColor: 'red'
      }
    }
  }
  // ...
}

function showLoginScreen() {
  if(!authStore.user)
    router.push("/login")
  else
    router.push("/")
}

showLoginScreen()
</script>

<template>
  <AppProvider>
    <div v-if="!authStore.user" class="login-register">
      <RouterView />
    </div>
    <div v-else class="app">
      <n-layout has-sider style="height: 100%;">
        <Navbar />      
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
