'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Role = 'citizen' | 'official';

interface AuthContextType {
    role: Role;
    setRole: (role: Role) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [role, setRoleState] = useState<Role>('citizen');

    useEffect(() => {
        const storedRole = localStorage.getItem('role') as Role;
        if (storedRole) {
            setRoleState(storedRole);
        }
    }, []);

    const setRole = (newRole: Role) => {
        setRoleState(newRole);
        localStorage.setItem('role', newRole);
    };

    const logout = () => {
        setRole('citizen');
        localStorage.removeItem('role');
    };

    return (
        <AuthContext.Provider value={{ role, setRole, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
