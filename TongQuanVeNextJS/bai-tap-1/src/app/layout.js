import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'Next.js Toolbar',
  description: 'Bài tập tạo Navigation Toolbar với Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <Navbar />
        <main style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
          {children}
        </main>
      </body>
    </html>
  );
}