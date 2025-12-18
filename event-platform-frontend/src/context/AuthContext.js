import React, { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    const login = async (credentials) => {
        // placeholder - should call API
        const fakeUser = { name: 'Demo', email: credentials.email }
        setUser(fakeUser)
        localStorage.setItem('token', 'demo-token')
    }

    const register = async (data) => {
        // placeholder - should call API
        await login({ email: data.email, password: data.password })
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('token')
    }

    useEffect(() => {
        // try to load user from token (placeholder)
        const t = localStorage.getItem('token')
        if (t) setUser({ name: 'Demo' })
    }, [])

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
