import { defineStore } from 'pinia'
import { fetchWrapper } from '../helpers/fetchWrapper'

const baseUrl = `${import.meta.env.VITE_API_URL}`

export const useDoctorStore = defineStore({
    id: 'doctor',
    actions: {
        async register(doctor) {

            try {
                return await fetchWrapper.post(baseUrl + '/registerDoctor', doctor);
            } catch (error) {
                return error
            }
        },

        async findAllDoctors() {
            return await fetchWrapper.get(baseUrl + '/api/doctors');
        },
        async findDoctorById(id) {
            return await fetchWrapper.get(baseUrl + '/api/doctor/' + id)
        },
        async editDoctor(doctor) {
            await fetchWrapper.put(baseUrl + '/api/editDoctor', doctor)
        },
        async inactivateDoctor(doctor) {
            await fetchWrapper.delete(baseUrl + '/api/inactivateDoctor', doctor)
        }
    }
})
