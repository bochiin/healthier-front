import { defineStore } from 'pinia'
import { fetchWrapper } from '../helpers/fetchWrapper'

const baseUrl = `${import.meta.env.VITE_API_URL}`

export const useUserStore = defineStore({
    id: 'user',
    actions: {
        async register(user) {

            try {
                return await fetchWrapper.post(baseUrl + '/registerDoctor', user);
            } catch (error) {
                return error
            }
        },
        async findAllUsers() {
            return await fetchWrapper.get(baseUrl + '/api/users');
        },
        async findUserById(id) {
            return await fetchWrapper.get(baseUrl + '/api/user/' + id)
        } 
    }
})
