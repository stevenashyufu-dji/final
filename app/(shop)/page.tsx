import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingBag, Star, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";

export default async function Home() {
  // Fetch products from database, ordered by creation date desc
  const allProducts = await db.select().from(products).orderBy(desc(products.createdAt)).limit(6);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Navbar moved to layout */}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32 bg-gray-50 dark:bg-gray-900/10">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div className="flex flex-col justify-center space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
                    Spring Collection 2026
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl xl:text-6xl">
                    Redefining Modern E-Commerce
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl leading-relaxed">
                    Experience blazing fast shopping powered by Bun & Next.js. Curated products, seamless checkout, and premium quality.
                  </p>
                </div>
                <div className="flex flex-col gap-3 min-[400px]:flex-row">
                  <Link href="/products">
                    <Button size="lg" className="h-12 px-8 w-full sm:w-auto">
                      Start Shopping <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/products">
                    <Button variant="outline" size="lg" className="h-12 px-8 w-full sm:w-auto">
                      View Lookbook
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-primary" /> Secure Checkout
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-primary" /> Fast Shipping
                  </div>
                </div>
              </div>
              <div className="mx-auto lg:ml-auto relative aspect-square w-full max-w-[500px]">
                <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-500 opacity-20 absolute inset-0 blur-3xl" />
                <div className="relative w-full h-full bg-white dark:bg-zinc-800 rounded-2xl border shadow-2xl flex items-center justify-center overflow-hidden">
                  <div className="text-9xl">👟</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Trending Now</h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                  Top picks from our community this week.
                </p>
              </div>
            </div>
            {allProducts.length === 0 ? (
              <div className="text-center text-muted-foreground py-12">
                <p>No products found. Run seed script to populate! 🌱</p>
              </div>
            ) : (
              <div className="mx-auto grid max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {allProducts.map((product) => (
                  <Link href={`/products/${product.slug}`} key={product.id} className="group">
                    <Card key={product.id} className="h-full overflow-hidden border-0 shadow-lg bg-card transition-all hover:-translate-y-1 hover:shadow-xl flex flex-col">
                      <div className="aspect-[4/3] w-full bg-muted/50 object-cover flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-500">
                        {product.image}
                      </div>
                      <CardContent className="p-6 flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-lg hover:text-primary cursor-pointer transition-colors line-clamp-1">
                              {product.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">{product.category}</p>
                          </div>
                          <div className="flex items-center bg-secondary px-2 py-1 rounded text-xs font-semibold whitespace-nowrap">
                            <Star className="h-3 w-3 fill-primary text-primary mr-1" /> {product.rating}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                        <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
                      </CardContent>
                      <CardFooter className="p-6 pt-0 mt-auto">
                        <Button className="w-full font-semibold">
                          View Details
                        </Button>
                      </CardFooter>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="w-full border-t py-12 bg-gray-50 dark:bg-gray-900/50">
        <div className="container px-4 md:px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h4 className="font-bold text-lg">BunStore</h4>
            <p className="text-sm text-muted-foreground">The fastest e-commerce experience on the web.</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/products" className="hover:text-foreground">All Products</Link></li>
              <li><Link href="/products" className="hover:text-foreground">New Arrivals</Link></li>
              <li><Link href="#" className="hover:text-foreground">Sale</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Help Center</Link></li>
              <li><Link href="#" className="hover:text-foreground">Returns</Link></li>
              <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
