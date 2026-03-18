import {Input, Table} from "@mantine/core"
import {useNavigate} from "react-router-dom"
import {useClients} from "../../entities/client/use-clients"
import {type Client} from "../../entities/client/types"
import {useState} from "react";
import {useDebouncedValue} from "@mantine/hooks";

export const ClientsPage = () => {
    const navigate = useNavigate()
    const [search, setSearch] = useState("")
    const [debouncedSearch] = useDebouncedValue(search, 300)
    const {data, isLoading, error} = useClients(debouncedSearch)
    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error loading clients</div>

    return (
        <div>
            <h2>Clients</h2>
            <Input placeholder="Search..." value={search}
                   onChange={(e) => setSearch(e.target.value)}/>

            <Table striped highlightOnHover withTableBorder>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Name</Table.Th>
                        <Table.Th>Email</Table.Th>
                        <Table.Th>Phone</Table.Th>
                        <Table.Th>Company</Table.Th>
                    </Table.Tr>
                </Table.Thead>

                <Table.Tbody>
                    {data?.map((client: Client) => (
                        <Table.Tr
                            key={client.id}
                            style={{cursor: "pointer"}}
                            onClick={() => navigate(`/clients/${client.id}`)}
                        >
                            <Table.Td>{client.name}</Table.Td>
                            <Table.Td>{client.email}</Table.Td>
                            <Table.Td>{client.phone}</Table.Td>
                            <Table.Td>{client.company}</Table.Td>
                        </Table.Tr>
                    ))}
                </Table.Tbody>
            </Table>
        </div>
    )
}