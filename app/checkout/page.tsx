"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCart } from "@/hooks/use-cart";
import { useState, useEffect } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { items, getFormattedTotalPrice, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (items.length === 0 && !success) {
            router.push("/cart");
        }
    }, [items, success, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        setLoading(false);
        setSuccess(true);
        clearCart();
    };

    if (success) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                    <CheckCircle2 className="h-12 w-12" />
                </div>
                <h1 className="text-3xl font-bold">Order Placed Successfully!</h1>
                <p className="text-muted-foreground max-w-[400px]">
                    Thank you for your purchase. You will receive an email confirmation shortly.
                </p>
                <Link href="/products">
                    <Button size="lg" className="mt-4">
                        Continue Shopping
                    </Button>
                </Link>
            </div>
        );
    }

    if (items.length === 0) return null;

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container px-4 md:px-6 max-w-4xl">
                <h1 className="text-3xl font-bold tracking-tight mb-8">Checkout</h1>
                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Shipping Information</CardTitle>
                                <CardDescription>Enter your delivery details.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">First Name</label>
                                            <Input required placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Last Name</label>
                                            <Input required placeholder="Doe" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email</label>
                                        <Input required type="email" placeholder="john@example.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Address</label>
                                        <Input required placeholder="123 Bun St" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">City</label>
                                            <Input required placeholder="San Francisco" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Zip Code</label>
                                            <Input required placeholder="94105" />
                                        </div>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>

                        <Card className="mt-6">
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                                <CardDescription>Secure encrypted payment.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="p-4 border rounded-md bg-muted/50 text-center text-sm text-muted-foreground">
                                    💳 Payment Gateway Integration would go here (Stripe/PayPal)
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div>
                        <Card className="sticky top-24">
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-4">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex justify-between text-sm">
                                            <span>{item.name} x {item.quantity}</span>
                                            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t pt-4 space-y-2">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>{getFormattedTotalPrice()}</span>
                                    </div>
                                </div>
                                <Button type="submit" form="checkout-form" className="w-full" size="lg" disabled={loading}>
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                                        </>
                                    ) : (
                                        "Place Order"
                                    )}
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
