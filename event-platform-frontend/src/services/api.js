const API = process.env.VITE_API_URL || 'http://localhost:5000/api'

export async function request(path, options = {}) {
    const url = `${API}${path}`
    const res = await fetch(url, options)
    if (!res.ok) {
        const errText = await res.text()
        throw new Error(errText || 'API error')
    }
    return res.json()
}

export default { request }
