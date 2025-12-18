import React, { createContext, useReducer, useEffect } from 'react';
import { authAPI, setAuthToken } from '../services/api';

const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
    user: null,
};

const AUTH_SUCCESS = 'AUTH_SUCCESS';
const AUTH_ERROR = 'AUTH_ERROR';
const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
const LOGIN_FAIL = 'LOGIN_FAIL';
const LOGOUT = 'LOGOUT';
const USER_LOADED = 'USER_LOADED';
const AUTH_LOADING = 'AUTH_LOADING';

const authReducer = (state, action) => {
    switch (action.type) {
        case USER_LOADED:
            return {
                ...state,
                isAuthenticated: true,
                loading: false,
                user: action.payload,
            };
        case AUTH_SUCCESS:
        case LOGIN_SUCCESS:
            localStorage.setItem('token', action.payload.token);
            return {
                ...state,
                ...action.payload,
                isAuthenticated: true,
                loading: false,
            };
        case AUTH_ERROR:
        case LOGIN_FAIL:
        case LOGOUT:
            localStorage.removeItem('token');
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                loading: false,
                user: null,
                error: action.payload,
            };
        case AUTH_LOADING:
            return {
                ...state,
                loading: true,
            };
        default:
            return state;
    }
};

export const AuthContext = createContext(initialState);

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    useEffect(() => {
        if (state.token) {
            setAuthToken(state.token);
        } else {
            setAuthToken(null);
        }
    }, [state.token]);

    const loadUser = async () => {
        if (localStorage.token) {
            setAuthToken(localStorage.token);
        }

        try {
            dispatch({ type: AUTH_LOADING });
            const res = await authAPI.getCurrentUser();
            const user = res.data;
            // Ensure there's a consistent `id` field for convenience across the app
            if (user && user._id && !user.id) user.id = user._id;
            dispatch({
                type: USER_LOADED,
                payload: user,
            });
        } catch (err) {
            dispatch({ type: AUTH_ERROR });
        }
    };

    const register = async (formData) => {
        try {
            dispatch({ type: AUTH_LOADING });
            const res = await authAPI.register(formData);
            dispatch({
                type: AUTH_SUCCESS,
                payload: res.data,
            });
            loadUser();
        } catch (err) {
            dispatch({
                type: AUTH_ERROR,
                payload: err.response.data.msg,
            });
        }
    };

    const login = async (formData) => {
        try {
            dispatch({ type: AUTH_LOADING });
            const res = await authAPI.login(formData);
            dispatch({
                type: LOGIN_SUCCESS,
                payload: res.data,
            });
            loadUser();
        } catch (err) {
            dispatch({
                type: LOGIN_FAIL,
                payload: err.response.data.msg,
            });
        }
    };

    const logout = () => dispatch({ type: LOGOUT });

    return (
        <AuthContext.Provider
            value={{
                ...state,
                register,
                login,
                logout,
                loadUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
