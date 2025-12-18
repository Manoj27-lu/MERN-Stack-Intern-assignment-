import React, { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

export default function Login() {
    const { login } = useContext(AuthContext) || {}
    const [form, setForm] = useState({ email: '', password: '' })

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })
    const onSubmit = e => {
        e.preventDefault()
        if (login) login(form)
    }

    return (
        <form onSubmit={onSubmit}>
            <h2>Login</h2>
            <input name="email" value={form.email} onChange={onChange} placeholder="Email" />
            <input name="password" type="password" value={form.password} onChange={onChange} placeholder="Password" />
            <button type="submit">Login</button>
        </form>
    )
}
