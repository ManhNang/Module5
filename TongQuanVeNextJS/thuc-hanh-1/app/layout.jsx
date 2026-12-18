import './globals.css';
import Link from 'next/link';

export const metadata = {
    title: 'Next Login Demo',
    description: 'Basic login with routing in Next.js App Router',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <nav style={{
                    backgroundColor: '#f0f0f0',
                    padding: '12px 24px',
                    display: 'flex',
                    gap: '20px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                }}>
                    <Link href="/">Home</Link>
                    <Link href="/about">About Us</Link>
                    <Link href="/blog">Blog</Link>
                    <Link href="/login">Logout</Link>
                </nav>
                
                <main style={{ padding: '40px 20px', maxWidth: '960px', margin: '0 auto' }}>
                    {children}
                </main>
            </body>
        </html>
    );
}