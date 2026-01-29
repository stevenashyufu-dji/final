export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-2xl text-center space-y-6">
            <h1 className="text-4xl font-bold">About BunStore</h1>
            <p className="text-xl text-muted-foreground">
                We are building the fastest e-commerce experience on the planet,
                utilizing the power of Bun runtime and Next.js App Router.
            </p>
            <div className="p-6 bg-muted/30 rounded-lg text-left text-sm space-y-2">
                <p><strong>Stack:</strong></p>
                <ul className="list-disc list-inside">
                    <li>Runtime: <span className="font-mono">Bun v1.3.7</span></li>
                    <li>Framework: <span className="font-mono">Next.js 15</span></li>
                    <li>Database: <span className="font-mono">SQLite (via Bun native driver)</span></li>
                    <li>ORM: <span className="font-mono">Drizzle</span></li>
                    <li>UI: <span className="font-mono">Shadcn/UI + Tailwind v4</span></li>
                </ul>
            </div>
        </div>
    );
}
