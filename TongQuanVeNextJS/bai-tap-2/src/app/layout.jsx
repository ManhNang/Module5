import './globals.css';

export const metadata = {
  title: 'Danh sách nhân vật Studio Ghibli',
  description: 'Ứng dụng Next.js hiển thị danh sách nhân vật từ Studio Ghibli API',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body
        style={{
          margin: 0,
          backgroundColor: '#f8fafc',
          color: '#1e293b',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
          {children}
        </main>
      </body>
    </html>
  );
}