"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { dustbins as allDustbins } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Search } from 'lucide-react';
import { MunicipalityAnalytics } from './municipality-analytics';

export function MunicipalityDashboard() {
    const [searchTerm, setSearchTerm] = useState('');
    const router = useRouter();

    const filteredDustbins = allDustbins.filter(dustbin =>
        dustbin.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dustbin.street.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleViewDetails = (dustbinId: string) => {
        router.push(`/dashboard/municipality/${dustbinId}`);
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                <h1 className="text-3xl font-bold text-primary">Municipality Dashboard</h1>
                <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search by ID or Street..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <MunicipalityAnalytics />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredDustbins.map(dustbin => {
                    const isOverflowing = dustbin.fillLevel >= 80;
                    return (
                        <Card key={dustbin.id}>
                            <CardHeader>
                                <CardTitle>Dustbin {dustbin.id}</CardTitle>
                                <CardDescription>{dustbin.street}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-between items-baseline mb-1">
                                    <span className="text-sm font-medium">Fill Level</span>
                                    <span className={`text-lg font-bold ${isOverflowing ? 'text-destructive' : ''}`}>{dustbin.fillLevel}%</span>
                                </div>
                                <Progress value={dustbin.fillLevel} className={isOverflowing ? '[&>div]:bg-destructive' : ''} />
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" onClick={() => handleViewDetails(dustbin.id)}>
                                    View Details
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
            {filteredDustbins.length === 0 && (
                 <div className="text-center col-span-full py-16 text-muted-foreground">
                    <p>No dustbins found matching your search.</p>
                </div>
            )}
        </div>
    );
}
