'use client';

import { useAuth } from '@/lib/auth-context';

export function RoleSwitcher() {
    const { role, setRole } = useAuth();

    return (
        <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">View as:</span>
            <div className="flex border rounded-md overflow-hidden">
                <button
                    onClick={() => setRole('citizen')}
                    className={`px-3 py-1 ${role === 'citizen' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-accent'}`}
                >
                    Citizen
                </button>
                <button
                    onClick={() => setRole('official')}
                    className={`px-3 py-1 ${role === 'official' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-accent'}`}
                >
                    Official
                </button>
            </div>
        </div>
    );
}
