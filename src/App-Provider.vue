<template>
    <n-loading-bar-provider>
        <n-message-provider>
            <slot></slot>
        </n-message-provider>
    </n-loading-bar-provider>
</template>

<script lang="ts" setup>
import { NLoadingBarProvider, NMessageProvider } from 'naive-ui'

</script>

<style>

</style>