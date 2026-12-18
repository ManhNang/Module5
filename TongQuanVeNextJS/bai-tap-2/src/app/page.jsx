import CharacterTable from '@/components/CharacterTable';
import { getGhibliCharacters } from '@/services/ghibliService';

export default async function HomePage() {
  let characters = [];
  let errorMessage = '';

  try {
    characters = await getGhibliCharacters();
  } catch (error) {
    errorMessage = error.message || 'Đã xảy ra lỗi khi tải dữ liệu.';
  }

  return (
    <section>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#0f172a' }}>
        Danh sách nhân vật Studio Ghibli
      </h1>
      <p style={{ marginBottom: '1.5rem', color: '#475569' }}>
        Dữ liệu được lấy trực tiếp từ{' '}
        <a
          href="https://ghibliapi.vercel.app/people"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#2563eb' }}
        >
          Studio Ghibli API
        </a>
        .
      </p>

      {errorMessage ? (
        <div
          style={{
            padding: '1rem',
            borderRadius: '8px',
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            border: '1px solid #fecaca',
          }}
        >
          {errorMessage}
        </div>
      ) : (
        <CharacterTable characters={characters} />
      )}
    </section>
  );
}