import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Star, ShoppingCart, Truck, Shield } from "lucide-react";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const product = await db.select().from(products).where(eq(products.slug, slug)).get();

    if (!product) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container px-4 md:px-6">
                <Link href="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
                </Link>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Product Image Placeholder */}
                    <div className="aspect-square bg-muted/30 rounded-2xl flex items-center justify-center text-9xl border shadow-inner">
                        {product.image}
                    </div>

                    {/* Product Info */}
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{product.category}</span>
                                <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
                                    <Star className="h-4 w-4 fill-current" /> {product.rating} (128 reviews)
                                </div>
                            </div>
                            <h1 className="text-4xl font-extrabold tracking-tight mb-2">{product.name}</h1>
                            <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
                        </div>

                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                            <p>{product.description}</p>
                            <p>
                                Normally, detailed delivery information and return policy would go here.
                                This product works perfectly with Bun and Next.js projects!
                            </p>
                        </div>

                        <div className="flex flex-col gap-4 pt-6 border-t">
                            <AddToCartButton product={{
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                            }} />
                            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Truck className="h-4 w-4" /> Free Shipping
                                </div>
                                <div className="flex items-center gap-2">
                                    <Shield className="h-4 w-4" /> 2 Year Warranty
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
