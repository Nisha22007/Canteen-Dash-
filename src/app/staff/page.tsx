'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import Header from '@/components/header';
import LoadingBlock from '@/components/loading-block';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { MenuItem as MenuItemType, Order } from '@/lib/types';
import { mockOrders } from '@/lib/mock-data';
import { menuDB } from '@/lib/db';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Bell, Clock, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { playCoinSound } from '@/lib/sounds';

const OrderCard = ({ order, onStatusChange, onEstimateChange }: { order: Order; onStatusChange: (id: string, status: Order['status']) => void; onEstimateChange: (id: string, time: number) => void; }) => {
    return (
        <Card className="mb-4 pixel-border">
            <CardHeader>
                <CardTitle className="flex justify-between items-start text-shadow-sm">
                    <span>Order #{order.id.split('-')[1]}</span>
                    {order.isFaculty && <Badge className="pixel-border-sm bg-yellow-400 text-black"><Star className="w-4 h-4 mr-1" />Faculty Express</Badge>}
                </CardTitle>
                <CardDescription>
                    For {order.studentName} | Arriving around: {order.targetArrivalTime}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2 mb-4">
                    {order.items.map(item => (
                        <li key={item.menuItem.id} className="flex justify-between">
                            <span>{item.menuItem.name}</span>
                            <span className="font-bold">x{item.quantity}</span>
                        </li>
                    ))}
                </ul>
                <Separator className="my-4" />
                <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total:</span>
                    <span>₹{order.total.toFixed(2)}</span>
                </div>
                <div className="mt-4 space-y-2">
                    <div className="text-sm font-semibold">Status: <Badge variant="outline" className="pixel-border-sm">{order.status}</Badge></div>
                    {order.status === 'new' && (
                        <div className="grid grid-cols-2 gap-2">
                             <Button className="w-full pixel-border-sm" onClick={() => onStatusChange(order.id, 'preparing')}>Accept Order</Button>
                             <Button className="w-full pixel-border-sm" variant="destructive">Reject</Button>
                        </div>
                    )}
                    {order.status === 'preparing' && (
                         <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">Send ETA to student:</p>
                            <div className="grid grid-cols-3 gap-2">
                                <Button size="sm" variant="outline" className="pixel-border-sm" onClick={() => onEstimateChange(order.id, 5)}>5 min</Button>
                                <Button size="sm" variant="outline" className="pixel-border-sm" onClick={() => onEstimateChange(order.id, 10)}>10 min</Button>
                                <Button size="sm" variant="outline" className="pixel-border-sm" onClick={() => onEstimateChange(order.id, 15)}>15 min</Button>
                            </div>
                            <Button className="w-full pixel-border-sm" onClick={() => onStatusChange(order.id, 'ready')}>
                                <Bell className="mr-2 h-4 w-4" />
                                Mark as Ready
                            </Button>
                        </div>
                    )}
                     {order.status === 'ready' && <p className="text-green-600 font-semibold text-center p-2 bg-green-100 rounded-md">Waiting for pickup</p>}

                </div>

            </CardContent>
        </Card>
    )
}

const MenuInventory = ({ items, onStockChange }: { items: MenuItemType[]; onStockChange: (id: string, inStock: boolean) => void }) => (
    <Card className="pixel-border h-full">
        <CardHeader>
            <CardTitle className="text-2xl font-pixel text-shadow">Menu Inventory</CardTitle>
            <CardDescription>Toggle item availability in real-time.</CardDescription>
        </CardHeader>
        <CardContent>
            <ScrollArea className="h-[60vh]">
                <div className="space-y-4">
                    {items.map(item => (
                        <div key={item.id} className="flex items-center justify-between p-2 rounded-md bg-card border">
                            <div>
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-sm text-muted-foreground">₹{item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Label htmlFor={`stock-${item.id}`} className={item.inStock ? 'text-green-600' : 'text-red-600'}>
                                    {item.inStock ? 'On' : 'Off'}
                                </Label>
                                <Switch
                                    id={`stock-${item.id}`}
                                    checked={item.inStock}
                                    onCheckedChange={(checked) => onStockChange(item.id, checked)}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </CardContent>
    </Card>
)

export default function StaffPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const [orders, setOrders] = useState<Order[]>([]);
    const [menuItems, setMenuItems] = useState<MenuItemType[]>([]);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        } else if (user) {
            setOrders(mockOrders.filter(o => o.status !== 'completed'));
            setMenuItems(menuDB.getMenuItems());
        }
    }, [user, loading, router]);
    
    // Simulate new order arrival
    useEffect(() => {
        const interval = setInterval(() => {
            const isNewOrder = Math.random() > 0.8;
            if (isNewOrder && orders.length < 5) {
                const newOrder: Order = { ...mockOrders[0], id: `order-${Date.now()}`, createdAt: Date.now() };
                setOrders(prev => [newOrder, ...prev]);
                playCoinSound();
                toast({
                    title: "New Order Arrived!",
                    description: `Order #${newOrder.id.split('-')[1]} from ${newOrder.studentName}`,
                });
            }
        }, 10000); // Check for new orders every 10 seconds
        return () => clearInterval(interval);
    }, [orders, toast]);

    const handleStatusChange = (id: string, status: Order['status']) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
        toast({ title: "Order Updated", description: `Order #${id.split('-')[1]} is now ${status}.` });
    }
    
    const handleEstimateChange = (id: string, time: number) => {
        setOrders(orders.map(o => o.id === id ? { ...o, estimatedTime: time, status: 'preparing' } : o));
        toast({ title: "ETA Sent", description: `Notified student for Order #${id.split('-')[1]} with a ${time} minute ETA.` });
    }

    const handleStockChange = (id: string, inStock: boolean) => {
        menuDB.updateMenuItemStock(id, inStock);
        setMenuItems(menuDB.getMenuItems());
        toast({
            title: "Inventory Updated",
            description: `${menuItems.find(i => i.id === id)?.name} is now ${inStock ? 'available' : 'unavailable'}.`,
        });
    }
    
    if (loading || !user) {
        return (
            <div className="flex items-center justify-center min-h-screen mario-block-background">
                <LoadingBlock />
            </div>
        );
    }

    const newOrders = orders.filter(o => o.status === 'new').sort((a,b) => b.createdAt - a.createdAt);
    const preparingOrders = orders.filter(o => o.status === 'preparing').sort((a,b) => a.createdAt - b.createdAt);
    const readyOrders = orders.filter(o => o.status === 'ready').sort((a,b) => a.createdAt - b.createdAt);


    return (
        <div className="flex flex-col min-h-screen mario-block-background">
            <Header />
            <main className="container mx-auto p-4 md:p-8 flex-grow">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
                    <div className="lg:col-span-2">
                        <Card className="pixel-border h-full">
                            <CardHeader>
                                <CardTitle className="text-2xl font-pixel text-shadow">Incoming Orders</CardTitle>
                                <CardDescription>Manage and update order statuses.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ScrollArea className="h-[60vh]">
                                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                        {[...newOrders, ...preparingOrders, ...readyOrders].map(order => (
                                            <OrderCard key={order.id} order={order} onStatusChange={handleStatusChange} onEstimateChange={handleEstimateChange} />
                                        ))}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                        </Card>
                    </div>
                    <div>
                        <MenuInventory items={menuItems} onStockChange={handleStockChange} />
                    </div>
                </div>
            </main>
        </div>
    );
}
