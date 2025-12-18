import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from '../../Navbar';
import { AuthContext } from '../../../context/AuthContext';

describe('NavBar', () => {
    test('shows authenticated links when user is authenticated', () => {
        const value = { isAuthenticated: true, user: { name: 'Test' }, logout: jest.fn() };

        render(
            <AuthContext.Provider value={value}>
                <MemoryRouter>
                    <NavBar />
                </MemoryRouter>
            </AuthContext.Provider>
        );

        expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
        expect(screen.getByText(/My Events/i)).toBeInTheDocument();
        expect(screen.getByText(/Profile/i)).toBeInTheDocument();
        expect(screen.getByText(/Logout/i)).toBeInTheDocument();
    });

    test('shows guest links when user is not authenticated', () => {
        const value = { isAuthenticated: false, user: null, logout: jest.fn() };

        render(
            <AuthContext.Provider value={value}>
                <MemoryRouter>
                    <NavBar />
                </MemoryRouter>
            </AuthContext.Provider>
        );

        expect(screen.getByText(/Register/i)).toBeInTheDocument();
        expect(screen.getByText(/Login/i)).toBeInTheDocument();
    });
});
