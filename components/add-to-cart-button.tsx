"use client";

import { Button } from "@/components/ui/button";
import { useCart, CartItem } from "@/hooks/use-cart";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

interface AddToCartButtonProps {
    product: {
        id: number;
        name: string;
        price: number;
        image: string;
    };
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
    const addItem = useCart((state) => state.addItem);
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
        });

        // Visual feedback
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <Button
            size="lg"
            className="w-full md:w-auto h-14 text-lg transition-all"
            onClick={handleAddToCart}
            disabled={isAdded}
        >
            {isAdded ? (
                <>✅ Added to Cart</>
            ) : (
                <>
                    <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                </>
            )}
        </Button>
    );
}
