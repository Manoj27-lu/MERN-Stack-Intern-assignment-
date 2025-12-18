import React, { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

export default function Register() {
    const { register } = useContext(AuthContext) || {}
    const [form, setForm] = useState({ name: '', email: '', password: '' })

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })
    const onSubmit = e => {
        e.preventDefault()
        if (register) register(form)
    }

    return (
        <form onSubmit={onSubmit}>
            <h2>Register</h2>
            <input name="name" value={form.name} onChange={onChange} placeholder="Name" />
            <input name="email" value={form.email} onChange={onChange} placeholder="Email" />
            <input name="password" type="password" value={form.password} onChange={onChange} placeholder="Password" />
            <button type="submit">Register</button>
        </form>
    )
}
