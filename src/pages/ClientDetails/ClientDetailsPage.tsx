import {useParams} from "react-router-dom";
import {useClientById, useUpdateClient} from "../../entities/client/use-clients.ts";
import {Button, Table} from "@mantine/core";
import {useEffect, useState} from "react";

export const ClientDetailsPage = () => {
    const {id} = useParams()
    const mutation = useUpdateClient()

    const [name, setName] = useState("")
    const {data, isLoading, error} = useClientById(id)
    useEffect(() => {
        if (data && !name) {
            setName(data.name)
        }
    }, [data])
    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error loading client</div>
    if (!data) return <div>No data</div>
    const handleSave = () => {
        mutation.mutate({
            id: id!,
            data: {name}
        })
    }
    return (
        <div>
            <h2>Client Details</h2>

            <Table withTableBorder>
                <Table.Tbody>
                    <Table.Tr>
                        <Table.Td><strong>Name</strong></Table.Td>
                        <Table.Td>{data.name}</Table.Td>
                    </Table.Tr>

                    <Table.Tr>
                        <Table.Td><strong>Email</strong></Table.Td>
                        <Table.Td>{data.email}</Table.Td>
                    </Table.Tr>

                    <Table.Tr>
                        <Table.Td><strong>Phone</strong></Table.Td>
                        <Table.Td>{data.phone}</Table.Td>
                    </Table.Tr>

                    <Table.Tr>
                        <Table.Td><strong>Company</strong></Table.Td>
                        <Table.Td>{data.company}</Table.Td>
                    </Table.Tr>
                </Table.Tbody>
            </Table>
            <Button mt="md" onClick={handleSave} loading={mutation.isPending}>
                Save
            </Button>
        </div>
    )
}