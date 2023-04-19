<script setup>
  import AppProvider from './App-Provider.vue';
import LoginView from './views/LoginView.vue'
</script>

<template>
  <AppProvider>
    <div class="login">
      <LoginView />
    </div>
  </AppProvider>
</template>

<style scoped>
  .login {
    text-align: center;
    padding: 7% 30%;
  }

</style>
