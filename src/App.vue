<script setup>
import { useRouter } from 'vue-router';
import AppProvider from './App-Provider.vue';
import { useAuthStore } from './stores/auth.store';
import Navbar from './components/Navbar.vue'

const authStore = useAuthStore()
const router = useRouter();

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
    <v-else>
      <div class="app">
        <Navbar />
        <RouterView />
      </div>
    </v-else>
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
