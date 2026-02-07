'use client';

import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';

export function Navbar() {
    const { role, logout } = useAuth();
    const router = useRouter();

    return (
        <nav className="border-b bg-card">
            <div className="container mx-auto flex h-16 items-center px-4 justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-xl font-bold">
                        PromiseTracker
                    </Link>
                    <div className="flex gap-4">
                        <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                            All Promises
                        </Link>
                    </div>
                </div>
                <div>
                    {role === 'official' ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-muted-foreground">Logged in as Official</span>
                            <Button variant="outline" onClick={() => logout()}>Logout</Button>
                        </div>
                    ) : (
                        <Button onClick={() => router.push('/login')}>Login as Official</Button>
                    )}
                </div>
            </div>
        </nav>
    );
}
