'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { fetchPolitician, Politician } from '@/lib/api';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

// Helper to unwrap params
function useUnwrappedParams() {
    const params = useParams();
    return params;
}

export default function PoliticianDetails() {
    const { id } = useUnwrappedParams() as { id: string };
    const [politician, setPolitician] = useState<Politician | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchPolitician(id)
                .then(setPolitician)
                .finally(() => setLoading(false));
        }
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!politician) return <div>Politician not found</div>;

    return (
        <div className="space-y-8">
            <Button variant="ghost" asChild className="mb-4">
                <Link href="/">← Back to List</Link>
            </Button>

            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold">{politician.name}</h1>
                <div className="text-xl text-muted-foreground">Party: {politician.party}</div>
                <div className="text-sm text-muted-foreground">ID: {politician.id}</div>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Promises ({politician.promises?.length || 0})</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {politician.promises?.map((promise) => (
                        <Link key={promise.id} href={`/promises/${promise.id}`}>
                            <Card className="h-full hover:bg-accent/50 transition-colors cursor-pointer">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <Badge variant={
                                            promise.status === 'เงียบหาย' ? 'destructive' :
                                                promise.status === 'กำลังดำเนินการ' ? 'default' : 'secondary'
                                        }>
                                            {promise.status}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">{promise.date_announced}</span>
                                    </div>
                                    <CardTitle className="mt-2 text-lg">{promise.description}</CardTitle>
                                </CardHeader>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
