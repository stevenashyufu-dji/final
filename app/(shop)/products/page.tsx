import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import Link from "next/link";

export default async function ProductsPage() {
    const allProducts = await db.select().from(products);

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col space-y-4 mb-12">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Link href="/" className="hover:text-foreground">Home</Link>
                        <span>/</span>
                        <span>Products</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
                    <p className="text-muted-foreground">Browse our complete collection of high-quality items.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {allProducts.map((product) => (
                        <Link href={`/products/${product.slug}`} key={product.id} className="group">
                            <Card className="h-full overflow-hidden border-0 shadow-sm bg-card transition-all hover:shadow-md hover:-translate-y-1">
                                <div className="aspect-square bg-muted/30 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-300">
                                    {product.image}
                                </div>
                                <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold text-base line-clamp-1 group-hover:text-primary transition-colors">{product.name}</h3>
                                        <div className="flex items-center gap-1 text-xs font-semibold bg-secondary px-1.5 py-0.5 rounded">
                                            <Star className="h-3 w-3 fill-primary text-primary" /> {product.rating}
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
                                    <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
                                </CardContent>
                                <CardFooter className="p-4 pt-0">
                                    <Button variant="secondary" className="w-full">View Details</Button>
                                </CardFooter>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
