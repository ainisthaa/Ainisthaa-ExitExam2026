'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createUpdate, fetchPromise, PromiseEntity } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

// Helper to unwrap params
function useUnwrappedParams() {
    const params = useParams();
    return params;
}

export default function PromiseDetails() {
    const { id } = useUnwrappedParams() as { id: string };
    const { role } = useAuth();
    const router = useRouter();
    const [promise, setPromise] = useState<PromiseEntity | null>(null);
    const [description, setDescription] = useState('');
    const [newStatus, setNewStatus] = useState('');
    const [loading, setLoading] = useState(true);

    const loadData = () => {
        fetchPromise(Number(id))
            .then(setPromise)
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (id) loadData();
    }, [id]);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!description) return;
        try {
            await createUpdate(Number(id), {
                update_date: new Date().toISOString().split('T')[0],
                description,
                ...(newStatus ? { status: newStatus } : {}),
            });
            setDescription('');
            setNewStatus('');
            loadData(); // Reload to see new update
        } catch (err) {
            alert('Failed to update. Note: Silent promises cannot be updated.');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!promise) return <div>Promise not found</div>;

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <Button variant="ghost" asChild className="mb-4">
                <Link href="/">← Back to List</Link>
            </Button>

            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">{promise.description}</h1>
                    <Badge variant={
                        promise.status === 'เงียบหาย' ? 'destructive' :
                            promise.status === 'กำลังดำเนินการ' ? 'default' : 'secondary'
                    } className="text-lg px-3 py-1">
                        {promise.status}
                    </Badge>
                </div>

                <div className="flex gap-4 text-muted-foreground">
                    <Link href={`/politicians/${promise.politician_id}`} className="hover:underline text-primary">
                        👤 {promise.politician?.name} ({promise.politician?.party})
                    </Link>
                    <span>📅 Announced: {promise.date_announced}</span>
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Updates Timeline</h2>
                {promise.updates && promise.updates.length > 0 ? (
                    <div className="space-y-4 border-l-2 border-muted pl-4 ml-2">
                        {promise.updates.map((update) => (
                            <div key={update.id} className="relative">
                                <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-primary" />
                                <div className="text-sm text-muted-foreground">{update.update_date}</div>
                                <div className="text-base">{update.description}</div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground italic">No updates yet.</p>
                )}
            </div>

            {promise.status !== 'เงียบหาย' && role === 'official' && (
                <Card>
                    <CardHeader>
                        <CardTitle>Add Progress Update (Official Only)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">New Status (Optional)</label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                >
                                    <option value="">Keep current status</option>
                                    <option value="กำลังดำเนินการ">กำลังดำเนินการ (In Progress)</option>
                                    <option value="เงียบหาย">เงียบหาย (Silent)</option>
                                </select>
                            </div>
                            <textarea
                                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                                placeholder="Describe the progress..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                            <Button type="submit">Submit Update</Button>
                        </form>
                    </CardContent>
                </Card>
            )}

            {promise.status !== 'เงียบหาย' && role !== 'official' && (
                <div className="p-4 rounded-lg bg-muted text-muted-foreground text-center">
                    Switch to "Official" role to add updates.
                </div>
            )}
        </div>
    );
}
