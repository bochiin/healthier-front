import { defineStore } from 'pinia'
import { fetchWrapper } from '../helpers/fetchWrapper'

const baseUrl = `${import.meta.env.VITE_API_URL}`

export const usePatientStore = defineStore({
    id: 'patients',
    actions: {
        async findAllPatients() {
            return await fetchWrapper.get(baseUrl + '/api/patients');
        }
    }
})

