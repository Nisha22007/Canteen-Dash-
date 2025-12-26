'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import Header from '@/components/header';
import LoadingBlock from '@/components/loading-block';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockOrders } from '@/lib/mock-data';
import type { Order } from '@/lib/types';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImageUrl = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return img ? img.imageUrl : "https://picsum.photos/seed/placeholder/600/400";
}

const getImageHint = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return img ? img.imageHint : "image";
}

const statusSteps = {
    new: { value: 25, label: "Order Placed" },
    preparing: { value: 60, label: "Uncle is Preparing" },
    ready: { value: 100, label: "Ready for Pickup!" },
    completed: { value: 100, label: "Order Completed" },
};

export default function OrderStatusPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const params = useParams();
    const { toast } = useToast();
    const [order, setOrder] = useState<Order | null>(null);

    const orderId = params.id as string;

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        } else if (user) {
            // In a real app, fetch this order by ID
            const foundOrder = mockOrders.find(o => o.id.includes(orderId.split('-')[1]));
            setOrder(foundOrder || mockOrders[1]); // Fallback to a mock order
        }
    }, [user, loading, router, orderId]);

    const handleQuickChat = () => {
        toast({
            title: "Ping Sent!",
            description: "The canteen staff knows you're on your way.",
        });
    };

    if (loading || !user || !order) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <LoadingBlock />
            </div>
        );
    }

    const progress = statusSteps[order.status].value;
    const progressLabel = statusSteps[order.status].label;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
                <Card className="w-full max-w-2xl pixel-border">
                    <CardHeader>
                        <CardTitle className="text-3xl font-headline">Your Order Status</CardTitle>
                        <CardDescription>Order #{order.id.split('-')[1]}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <p className="font-semibold">{progressLabel}</p>
                                {order.status === 'preparing' && order.estimatedTime && (
                                    <p className="text-sm text-primary font-bold animate-pulse">
                                        Ready in about {order.estimatedTime} mins
                                    </p>
                                )}
                            </div>
                            <Progress value={progress} className="h-4 pixel-border-sm" />
                            <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                <span>Placed</span>
                                <span>Preparing</span>
                                <span>Ready</span>
                            </div>
                        </div>

                        <Separator />

                        <div className="text-center">
                            <h3 className="text-lg font-semibold mb-2">Queue Status</h3>
                            <p className="text-4xl font-bold text-primary">
                                {mockOrders.findIndex(o => o.id === order.id)}
                            </p>
                            <p className="text-muted-foreground">people in line before you</p>
                        </div>
                        
                        <Separator />

                        {order.status === 'ready' || order.status === 'completed' ? (
                            <div className="text-center p-4 bg-accent/20 rounded-md pixel-border-sm">
                                <h3 className="text-2xl font-bold text-accent-foreground mb-4">Scan Your Golden Coin!</h3>
                                <div className="flex justify-center">
                                    <Image src={getImageUrl('qr-code')} alt="QR Code" width={200} height={200} className="rounded-lg pixel-border" data-ai-hint={getImageHint('qr-code')} />
                                </div>
                                <p className="mt-4 text-muted-foreground">Show this QR code at the counter to collect your order.</p>
                            </div>
                        ) : (
                            <div className="text-center">
                                <Button size="lg" className="pixel-border" onClick={handleQuickChat}>
                                    <MessageSquare className="mr-2 h-5 w-5" />
                                    I'm heading there now!
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
