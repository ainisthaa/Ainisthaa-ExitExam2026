'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { fetchPromises, PromiseEntity } from '@/lib/api';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
  const [promises, setPromises] = useState<PromiseEntity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPromises()
      .then(setPromises)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">All Promises</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {promises.map((promise) => (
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
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  By: <span className="font-semibold text-foreground">{promise.politician?.name}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Party: {promise.politician?.party}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
