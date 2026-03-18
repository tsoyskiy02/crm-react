import {createBrowserRouter} from "react-router-dom";
import {LoginPage} from "../../pages/Login/LoginPage.tsx";
import {ClientDetailsPage} from "../../pages/ClientDetails/ClientDetailsPage.tsx";
import {ClientsPage} from "../../pages/Clients/ClientsPage.tsx";
import {AppLayout} from "../../widgets/layout/AppLayout.tsx";

export const router = createBrowserRouter([
    {
        element: <AppLayout/>,
        children: [
            {
                path: "/",
                element: <ClientsPage/>
            },
            {
                path: "/clients/:id",
                element: <ClientDetailsPage/>
            }
        ]
    },
    {
        path: "/login",
        element: <LoginPage/>
    }
])