import { defineStore } from 'pinia'
import { fetchWrapper } from '../helpers/fetchWrapper'

const baseUrl = `${import.meta.env.VITE_API_URL}`

export const usePatientStore = defineStore({
    id: 'patients',
    actions: {
        async findAllPatients() {
            return await fetchWrapper.get(baseUrl + '/api/patients');
        },
        async findById(id) {
            return await fetchWrapper.get(baseUrl + '/api/patient/' + id)
        },
        async findSleepPeriod(id) {
            return await fetchWrapper.get(baseUrl + "/api/getSleepPeriodRecords/" + id)
        },
        async findWeights(id) {
            return await fetchWrapper.get(baseUrl + "/api/getWeight/" + id)
        },
        async findECGLastHour(id) {
            return await fetchWrapper.get(baseUrl + "/api/getECGLastHour/" + id)
        }
    }
})

