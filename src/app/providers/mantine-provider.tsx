import { MantineProvider as Mantine } from '@mantine/core'
import React from 'react'

export const AppMantineProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <Mantine>
            {children}
        </Mantine>
    )
}