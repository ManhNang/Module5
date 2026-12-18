const GHIBLI_API_URL = 'https://ghibliapi.vercel.app/people';

export async function getGhibliCharacters() {
  const response = await fetch(GHIBLI_API_URL, {
    cache: 'no-store', // Đảm bảo luôn lấy dữ liệu mới nhất (SSR)
  });

  if (!response.ok) {
    throw new Error('Không thể tải danh sách nhân vật Studio Ghibli.');
  }

  return response.json();
}