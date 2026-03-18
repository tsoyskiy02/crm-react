import {AppShell, NavLink} from "@mantine/core"
import {Link, Outlet} from "react-router-dom"

export const AppLayout = () => {
    return (
        <AppShell
            header={{height: 60}}
            navbar={{width: 250, breakpoint: "sm"}}
        >
            <AppShell.Header>
                CRM
            </AppShell.Header>

            <AppShell.Navbar>
                <NavLink
                    component={Link}
                    to="/"
                    label="Clients"
                />

                <NavLink
                    component={Link}
                    to="/login"
                    label="Login"
                />
            </AppShell.Navbar>

            <AppShell.Main p={65}>
                <Outlet/>
            </AppShell.Main>
        </AppShell>
    )
}