import { defineStore } from 'pinia'
import { fetchWrapper } from '../helpers/fetchWrapper'

const baseUrl = `${import.meta.env.VITE_API_URL}`

export const useMessageStore = defineStore({
    id: 'message',
    actions: {
        async findChatByIdsUsers(doctor_id, pacient_id) {

            let params = new URLSearchParams();
            params.append("doctor_id", doctor_id)
            params.append("pacient_id", pacient_id)

            return await fetchWrapper.get(baseUrl + "/api/chat?" + params.toString())
        },
        async createChat(chat) {
            await fetchWrapper.post(baseUrl + "/api/chat", chat)
        },
        async sendMessage(message) {
            await fetchWrapper.post(baseUrl + "/api/message", message)
        } 
    }
})
