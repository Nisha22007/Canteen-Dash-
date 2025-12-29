'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import Header from '@/components/header';
import LoadingBlock from '@/components/loading-block';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { mockOrders } from '@/lib/mock-data';
import { menuDB } from '@/lib/db';
import type { MenuItem as MenuItemType, Order, CartItem } from '@/lib/types';
import { FireFlowerIcon, MushroomIcon } from '@/components/pixel-icons';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { MinusCircle, PlusCircle, ShoppingCart, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImageUrl = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return img ? img.imageUrl : "https://picsum.photos/seed/placeholder/600/400";
}

const getImageHint = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return img ? img.imageHint : "food";
}

const CrowdMeter = () => {
    const crowdLevel = mockOrders.filter(o => o.status === 'new' || o.status === 'preparing').length;
    
    const getCrowdStatus = (activeOrdersCount: number) => {
      if (activeOrdersCount <= 5) {
        return { label: "WORLD 1-1", sub: "Very Peaceful", color: "bg-green-500", width: "w-1/3" };
      } else if (activeOrdersCount <= 15) {
        return { label: "WORLD 4-1", sub: "Getting Busy!", color: "bg-yellow-500", width: "w-2/3" };
      } else {
        return { label: "FINAL BOSS LEVEL", sub: "SUPER CROWDED!", color: "bg-red-500", width: "w-full" };
      }
    };
    
    const { label, sub, color, width } = getCrowdStatus(crowdLevel);

    return (
        <Card className="mb-6 pixel-border">
            <CardHeader>
                <CardTitle className="text-2xl font-pixel text-shadow">{label}</CardTitle>
                <CardDescription>{sub} ({crowdLevel} active orders)</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="w-full bg-muted-foreground/20 rounded-full h-4 pixel-border-sm">
                    <div className={`h-full rounded-full ${color} transition-all duration-500 ${width}`}></div>
                </div>
            </CardContent>
        </Card>
    );
};

const MenuItem = ({ item, onAddToCart }: { item: MenuItemType, onAddToCart: (itemId: string) => void }) => {
    
    const getIcon = (category: string) => {
        switch (category) {
            case 'Juices':
            case 'spicy':
                return <FireFlowerIcon className="absolute top-2 right-2 bg-white/70 p-1 rounded-full" />;
            case 'veg':
                return <MushroomIcon className="absolute top-2 right-2 bg-white/70 p-1 rounded-full" />;
            // Add other cases for new icons if necessary
            default:
                return null;
        }
    }

    return (
        <Card className="flex flex-col pixel-border h-full">
            <div className="relative h-40 w-full">
                <Image src={getImageUrl(item.image)} alt={item.name} fill style={{ objectFit: 'cover' }} data-ai-hint={getImageHint(item.image)} />
                {getIcon(item.category)}
            </div>
            <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
                <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-bold">₹{item.price.toFixed(2)}</p>
                    <Badge variant={item.inStock ? 'default' : 'destructive'} className="pixel-border-sm">
                        {item.inStock ? 'In Stock' : 'Out of Stock'}
                    </Badge>
                </div>
                <Button className="w-full mt-4 pixel-border-sm" disabled={!item.inStock} onClick={() => onAddToCart(item.id)}>
                    Add to Cart
                </Button>
            </CardContent>
        </Card>
    );
}

const CartSheet = ({ cart, menuItems, updateCart, clearCart }: { cart: CartItem[], menuItems: MenuItemType[], updateCart: (itemId: string, quantity: number) => void, clearCart: () => void }) => {
    const { toast } = useToast();
    const router = useRouter();

    const cartDetails = cart.map(cartItem => {
        const menuItem = menuItems.find(item => item.id === cartItem.menuItemId);
        return { ...menuItem, quantity: cartItem.quantity };
    }).filter(item => item.id);

    const total = cartDetails.reduce((sum, item) => sum + (item.price! * item.quantity), 0);

    const handlePlaceOrder = () => {
        if (cart.length === 0) {
            toast({ title: "Your cart is empty!", description: "Add some items before placing an order.", variant: 'destructive' });
            return;
        }
        const newOrderId = `order-${Date.now()}`;
        // In a real app, this would be a server action
        console.log("Placing order:", { id: newOrderId, cart, total });
        toast({ title: "Order Placed!", description: "Your order is in the queue." });
        clearCart();
        document.getElementById('cart-close')?.click();
        router.push(`/order/${newOrderId}`);
    };

    return (
        <Sheet>
            <SheetTrigger asChild>
                 <Button className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg pixel-border flex items-center justify-center">
                    <ShoppingCart className="h-8 w-8" />
                    {cart.length > 0 && <Badge className="absolute -top-1 -right-1 h-6 w-6 justify-center pixel-border-sm">{cart.reduce((acc, item) => acc + item.quantity, 0)}</Badge>}
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px] flex flex-col">
                <SheetHeader>
                    <SheetTitle className="text-2xl font-pixel text-shadow-sm">Your Order</SheetTitle>
                </SheetHeader>
                <ScrollArea className="flex-grow my-4">
                    {cartDetails.length === 0 ? (
                        <p className="text-muted-foreground text-center py-10">Your cart is empty. Let's get cooking!</p>
                    ) : (
                        cartDetails.map(item => (
                            <div key={item.id} className="flex items-center gap-4 mb-4">
                                <Image src={getImageUrl(item.image!)} alt={item.name!} width={64} height={64} className="rounded-md pixel-border-sm" data-ai-hint={getImageHint(item.image!)} />
                                <div className="flex-grow">
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">₹{item.price!.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateCart(item.id!, item.quantity - 1)}>
                                        <MinusCircle className="h-4 w-4" />
                                    </Button>
                                    <span className="font-bold w-4 text-center">{item.quantity}</span>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateCart(item.id!, item.quantity + 1)}>
                                        <PlusCircle className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))
                    )}
                </ScrollArea>
                {cartDetails.length > 0 && (
                    <>
                        <Separator />
                        <div className="space-y-4 my-4">
                             <div className="flex justify-between items-center text-xl font-bold">
                                <span>Total</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="arrival-time">Target Arrival Time</Label>
                                <Input id="arrival-time" type="time" className="pixel-border-sm" />
                            </div>
                        </div>
                    </>
                )}
                <SheetFooter className="mt-auto">
                    <SheetClose asChild>
                        <Button id="cart-close" variant="outline" className="pixel-border-sm">Continue Shopping</Button>
                    </SheetClose>
                     <Button className="pixel-border-sm" onClick={handlePlaceOrder}>Place Order</Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}

export default function StudentPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [menu, setMenu] = useState<MenuItemType[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const { toast } = useToast();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        } else if(user) {
            // Fetch menu in a real app
            setMenu(menuDB.getMenuItems());
        }
    }, [user, loading, router]);
    
    const updateCart = (itemId: string, quantity: number) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.menuItemId === itemId);
            if (quantity <= 0) {
                return prevCart.filter(item => item.menuItemId !== itemId);
            }
            if (existingItem) {
                return prevCart.map(item => item.menuItemId === itemId ? { ...item, quantity } : item);
            }
            return [...prevCart, { menuItemId: itemId, quantity }];
        });
    };

    const addToCart = (itemId: string) => {
        const existingItem = cart.find(item => item.menuItemId === itemId);
        updateCart(itemId, (existingItem?.quantity || 0) + 1);
        toast({
            title: "Item added!",
            description: `${menu.find(m => m.id === itemId)?.name} is in your cart.`,
        });
    };
    
    const clearCart = () => setCart([]);

    if (loading || !user) {
        return (
            <div className="flex items-center justify-center min-h-screen mario-block-background">
                <LoadingBlock />
            </div>
        );
    }
    
    const menuItems = menuDB.getMenuItems();

    const juices = menuItems.filter(i => i.category === "Juices");
    const drinks = menuItems.filter(i => i.category === "Drinks");
    const quickBites = menuItems.filter(i => i.category === "Quick Bites");
    const mainCourse = menuItems.filter(i => i.category === "Main Course");
    const nonVeg = menuItems.filter(i => i.category === "Non-Veg");
    const southIndian = menuItems.filter(i => i.category === "South Indian");
    const sandwichAndEgg = menuItems.filter(i => i.category === "Sandwich & Egg");

    return (
        <div className="flex flex-col min-h-screen mario-block-background">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <CrowdMeter />
                
                <div className="mb-8 p-4 rounded-lg bg-orange-400/80 pixel-border">
                    <h2 className="text-3xl font-bold font-pixel mb-4 text-shadow-sm">🔥 FIRE FLOWERS (FRESH JUICES)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {juices.map(item => <MenuItem key={item.id} item={item} onAddToCart={addToCart} />)}
                    </div>
                </div>

                <div className="mb-8 p-4 rounded-lg bg-blue-400/80 pixel-border">
                    <h2 className="text-3xl font-bold font-pixel mb-4 text-shadow-sm">❄️ ICE FLOWERS (COLD DRINKS)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {drinks.map(item => <MenuItem key={item.id} item={item} onAddToCart={addToCart} />)}
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold font-pixel mb-4 text-shadow-sm">Quick Bites</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {quickBites.map(item => <MenuItem key={item.id} item={item} onAddToCart={addToCart} />)}
                    </div>
                </div>
                
                <div className="mb-8">
                    <h2 className="text-3xl font-bold font-pixel mb-4 text-shadow-sm">The Main Quest (Main Course)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {mainCourse.map(item => <MenuItem key={item.id} item={item} onAddToCart={addToCart} />)}
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold font-pixel mb-4 text-shadow-sm">Indian Non-Veg (Bowser's Castle)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {nonVeg.map(item => <MenuItem key={item.id} item={item} onAddToCart={addToCart} />)}
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold font-pixel mb-4 text-shadow-sm">Yoshi's South Indian Special</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {southIndian.map(item => <MenuItem key={item.id} item={item} onAddToCart={addToCart} />)}
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold font-pixel mb-4 text-shadow-sm">Side Blocks (Sandwich & Egg)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {sandwichAndEgg.map(item => <MenuItem key={item.id} item={item} onAddToCart={addToCart} />)}
                    </div>
                </div>

                <CartSheet cart={cart} menuItems={menuItems} updateCart={updateCart} clearCart={clearCart}/>
            </main>
        </div>
    );
}
