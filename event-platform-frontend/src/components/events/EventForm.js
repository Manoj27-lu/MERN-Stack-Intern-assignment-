import React, { useState } from 'react'

export default function EventForm({ onSubmit, initial = {} }) {
    const [form, setForm] = useState({ title: '', description: '', date: '', location: '', ...initial })
    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })
    const submit = e => { e.preventDefault(); if (onSubmit) onSubmit(form) }

    return (
        <form onSubmit={submit}>
            <input name="title" value={form.title} onChange={onChange} placeholder="Title" />
            <textarea name="description" value={form.description} onChange={onChange} placeholder="Description" />
            <input name="date" value={form.date} onChange={onChange} placeholder="Date" />
            <input name="location" value={form.location} onChange={onChange} placeholder="Location" />
            <button type="submit">Save</button>
        </form>
    )
}
