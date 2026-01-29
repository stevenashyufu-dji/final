"use client";

import Link from "next/link";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

export function SiteHeader() {
    const { items } = useCart();
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch by only rendering cart count on client
    useEffect(() => {
        setMounted(true);
    }, []);

    const itemCount = items.reduce((total: number, item: { quantity: number }) => total + item.quantity, 0);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <span className="bg-primary text-primary-foreground p-1 rounded-md">BS</span>
                    <span>BunStore</span>
                </Link>
                <nav className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
                    <Link href="/products?category=digital" className="hover:text-primary transition-colors">Digital Assets</Link>
                    <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/cart">
                        <Button size="sm" className="rounded-full relative">
                            <ShoppingBag className="mr-2 h-4 w-4" />
                            Cart ({mounted ? itemCount : 0})
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
