<script setup>
  import AppProvider from './App-Provider.vue';
</script>

<template>
  <AppProvider>
    <div class="login-register">
      <RouterView />
    </div>
  </AppProvider>
</template>

<style scoped>
  .login-register {
    text-align: center;
    padding: 7% 30%;
  }

</style>
