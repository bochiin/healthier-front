import { defineStore } from 'pinia'
import router from '../router/index'
import { fetchWrapper } from '../helpers/fetchWrapper'

const baseURL = `${import.meta.env.VITE_API_URL}`

export const useAuthStore = defineStore({
    id: 'auth',
    state: () => ({
        // initialize state from local storage to enable user to stay logged in
        user: JSON.parse(localStorage.getItem('user')),
        returnUrl: null
    }),
    actions: {
        async login(email, password) {
            const user = await fetchWrapper.post(`${baseURL}/login`, { email, password, type: 'doctor' })

            // update pinia state
            this.user = user

            // store user details and basic auth data in local storage to keep user logged in between page refreshes
            localStorage.setItem('user', JSON.stringify(this.user))

            // redirect to previous url or default to home page
            router.push(this.returnUrl || (user.type == 'DOCTOR' ? '/' : '/doctors'));
        },

        logout() {
            localStorage.removeItem('user')
            router.push('/login')
            this.user = null;
        }
    }
})
