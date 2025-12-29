'use client';

import { useEffect, useState, useMemo } from 'react';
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
import { MessageSquare, CupSoda, Pizza } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FireFlowerIcon, MushroomIcon, StarIcon } from '@/components/pixel-icons';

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

type Firework = {
  id: number;
  angle: number;
  distance: number;
};

const GoldenCoin = ({ order }: { order: Order }) => {
    const [fireworks, setFireworks] = useState<Firework[]>([]);

    useEffect(() => {
        if (order.status === 'ready') {
            const newFireworks: Firework[] = Array.from({ length: 20 }).map((_, i) => ({
              id: Date.now() + i,
              angle: (i / 20) * 360,
              distance: Math.random() * 80 + 50,
            }));
            setFireworks(newFireworks);

            const timer = setTimeout(() => setFireworks([]), 1200);
            return () => clearTimeout(timer);
        }
    }, [order.status]);

    return (
        <div className="text-center p-4 bg-accent/20 rounded-md pixel-border-sm relative">
            <h3 className="text-2xl font-bold text-accent-foreground mb-4 text-shadow-sm">Scan Your Golden Coin!</h3>
            <div className="flex justify-center">
                 <div className="relative w-[220px] h-[220px] flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-yellow-400 animate-glow pixel-border z-0"></div>
                     <div className="relative z-10 w-[200px] h-[200px]">
                        <Image src={getImageUrl('qr-code')} alt="QR Code" width={200} height={200} className="rounded-lg pixel-border" data-ai-hint={getImageHint('qr-code')} />
                        {fireworks.map((sparkle) => (
                           <FireFlowerIcon
                                key={sparkle.id}
                                className="absolute top-1/2 left-1/2 text-orange-500 animate-firework"
                                style={{
                                '--angle': `${sparkle.angle}deg`,
                                '--distance': `${sparkle.distance}px`,
                                } as React.CSSProperties}
                            />
                        ))}
                     </div>
                </div>
            </div>
            <p className="mt-4 text-muted-foreground">Show this at the counter to collect your order.</p>
        </div>
    );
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
            const foundOrder = mockOrders.find(o => o.id.includes(orderId.split('-')[1]));
            if (foundOrder) {
                setOrder(foundOrder);
            } else {
                 // If no specific order found, create a mock one with the ID from URL
                setOrder({...mockOrders[2], id: orderId}); // Use ready status by default
            }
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
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center relative overflow-hidden">
                {/* Decorative Icons */}
                <CupSoda className="absolute top-1/4 left-1/4 h-40 w-40 text-secondary/10 translate-x-1/2 translate-y-1/2" />
                <Pizza className="absolute bottom-10 right-20 h-24 w-24 text-accent/10 rotate-12" />

                <div className="relative w-full max-w-2xl">
                     <StarIcon className="absolute -top-10 -left-10 h-16 w-16 animate-sparkle" />
                     <MushroomIcon className="absolute -top-5 -left-5 h-12 w-12" />
                     <StarIcon className="absolute -top-10 -right-10 h-16 w-16 animate-sparkle" style={{ animationDelay: '0.2s' }} />
                     <MushroomIcon className="absolute -top-5 -right-5 h-12 w-12 -scale-x-100" />
                     <StarIcon className="absolute -bottom-10 -left-10 h-16 w-16 animate-sparkle" style={{ animationDelay: '0.4s' }} />
                     <MushroomIcon className="absolute -bottom-5 -left-5 h-12 w-12" />
                     <StarIcon className="absolute -bottom-10 -right-10 h-16 w-16 animate-sparkle" style={{ animationDelay: '0.6s' }}/>
                     <MushroomIcon className="absolute -bottom-5 -right-5 h-12 w-12 -scale-x-100" />

                    <Card className="w-full pixel-border">
                        <CardHeader>
                            <CardTitle className="text-3xl font-headline text-shadow-sm">Your Order Status</CardTitle>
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

                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">Queue Position</h3>
                                    <p className="text-4xl font-bold text-primary">
                                        {mockOrders.findIndex(o => o.id === order.id) + 1}
                                    </p>
                                </div>
                                 <div>
                                    <h3 className="text-lg font-semibold mb-1">Your Total</h3>
                                     <p className="text-4xl font-bold text-secondary">
                                        ₹{order.total.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                            
                            <Separator />

                            {order.status === 'ready' || order.status === 'completed' ? (
                               <GoldenCoin order={order} />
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
                </div>
            </main>
        </div>
    );
}
