import { useCallback } from 'react';
import Timer from './components/Timer';

const START_SECONDS = 10;

export default function App() {
  // Dùng useCallback để giữ tham chiếu hàm ổn định, tránh re-trigger useEffect không cần thiết
  const handleTimeUp = useCallback(() => {
    alert("Time's up");
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <Timer initialSeconds={START_SECONDS} onComplete={handleTimeUp} />
    </div>
  );
}