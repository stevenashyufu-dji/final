"use client";

import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function CartPage() {
    const { items, removeItem, addItem, clearCart, getFormattedTotalPrice } = useCart();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null; // Avoid hydration mismatch
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center space-y-6">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                </div>
                <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
                <p className="text-muted-foreground max-w-[400px]">
                    Looks like you haven't added anything yet.
                </p>
                <Link href="/products">
                    <Button size="lg" className="mt-4">
                        Browse Products <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container px-4 md:px-6">
                <h1 className="text-3xl font-bold tracking-tight mb-8">Shopping Cart</h1>
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-6">
                        {items.map((item) => (
                            <Card key={item.id} className="overflow-hidden">
                                <CardContent className="p-6">
                                    <div className="flex gap-6 items-center">
                                        <div className="h-24 w-24 bg-muted/30 rounded-md flex items-center justify-center text-4xl flex-shrink-0">
                                            {item.image}
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <h3 className="font-semibold text-lg">{item.name}</h3>
                                            <p className="font-bold text-lg">${item.price.toFixed(2)}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-medium">Qty: {item.quantity}</span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <div className="flex justify-end">
                            <Button variant="outline" onClick={clearCart}>
                                Clear Cart
                            </Button>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <Card>
                            <CardContent className="p-6 space-y-6">
                                <h3 className="font-semibold text-lg">Order Summary</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span>{getFormattedTotalPrice()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Shipping</span>
                                        <span>Free</span>
                                    </div>
                                    <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>{getFormattedTotalPrice()}</span>
                                    </div>
                                </div>
                                <Link href="/checkout">
                                    <Button className="w-full mt-4" size="lg">
                                        Proceed to Checkout
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
