import { defineStore } from 'pinia'
import axios from 'axios'

const baseUrl = `${import.meta.env.VITE_API_URL}`

export const useUserStore = defineStore({
    id: 'auth',
    actions: {
        async register(user) {
            let response = axios.post(baseUrl + '/register', user, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            console.log(response)
        }
    }
})
