import {api} from "../../shared/api/axios"
import {type Client} from "./types"

export async function getClients(search: string): Promise<Client[]> {
    const normalized = search.trim()

    const response = await api.get("/clients", {
        params: normalized ? {name_like: normalized} : {}
    })

    return response.data
}

export async function getClientById(id: string): Promise<Client> {
    const response = await api.get("/clients/" + id)
    return response.data
}

export async function updateClient(id: string, data: Partial<Client>): Promise<Client> {
    const response = await api.put(`/clients/${id}`, data)
    return response.data
}