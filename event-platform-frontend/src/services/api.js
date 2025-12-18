import axios from 'axios';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common['x-auth-token'] = token;
    } else {
        delete api.defaults.headers.common['x-auth-token'];
    }
};

export const authAPI = {
    register: (userData) => api.post('/auth/register', userData),
    login: (userData) => api.post('/auth/login', userData),
    getCurrentUser: () => api.get('/auth'),
};

export const eventsAPI = {
    getAllEvents: () => api.get('/events'),
    getEventById: (id) => api.get(`/events/${id}`),
    createEvent: (eventData) => api.post('/events', eventData),
    updateEvent: (id, eventData) => api.put(`/events/${id}`, eventData),
    deleteEvent: (id) => api.delete(`/events/${id}`),
    getMyEvents: () => api.get('/events/my-events'),
};

export const rsvpAPI = {
    rsvpEvent: (id, status) => api.post(`/rsvp/${id}`, { status }),
    cancelRSVP: (id) => api.delete(`/rsvp/${id}`),
    getUserRSVPs: () => api.get('/rsvp/user'),
    checkRSVP: (id) => api.get(`/rsvp/check/${id}`),
};

export default api;
