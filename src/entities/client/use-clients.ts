import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query"
import {getClientById, getClients, updateClient} from "./api"
import type {Client} from "./types.ts";

export function useClients(search: string) {
    return useQuery({
        queryKey: ["clients", search],
        queryFn: () => getClients(search),
    })
}

export function useClientById(id: string | undefined) {
    const queryClient = useQueryClient()

    const queries = queryClient.getQueriesData<Client[]>({
        queryKey: ["clients"],
    })

    const clients = queries[0]?.[1]

    const initialClient = clients?.find(
        (client) => client.id === Number(id)
    )

    return useQuery({
        queryKey: ["client", id],
        queryFn: () => getClientById(id!),
        enabled: !!id,
        initialData: initialClient,
    })
}

export function useUpdateClient() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({id, data}: { id: string; data: Partial<Client> }) => updateClient(id, data),

        onSuccess: (updatedClient) => {
            queryClient.setQueryData(
                ["client", updatedClient.id],
                updatedClient
            )

            queryClient.setQueryData(["clients"], (old: Client[]) => {
                if (!old) return old

                return old.map((client) =>
                    client.id === updatedClient.id ? updatedClient : client
                )
            })
        }
    })
}