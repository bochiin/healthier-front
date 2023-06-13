import { defineStore } from 'pinia'
import { fetchWrapper } from '../helpers/fetchWrapper'

const baseURL = `${import.meta.env.VITE_API_URL}`

export const useAssociationDoctorPatientStore = defineStore({
    id: 'associationDoctorPacient',
    actions: {
        async associate(association) {
            return await fetchWrapper.post(`${baseURL}/api/associationDoctorPatient`, association)
        },
        async findAllAssociations() {
            return await fetchWrapper.get(`${baseURL}/api/associationDoctorPatient`)
        },
        async findAssociationsByIdDoctor(id) {
            return await fetchWrapper.get(`${baseURL}/api/associationsDoctor/` + id)
        }
    }
})
