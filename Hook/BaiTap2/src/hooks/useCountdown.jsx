import { useState, useEffect } from 'react';

export default function useCountdown(initialSeconds, onComplete) {
  const [timer, setTimer] = useState(initialSeconds);

  useEffect(() => {
    // Khi đạt 0: kích hoạt callback (alert) và dừng bộ đếm
    if (timer <= 0) {
      onComplete?.();
      return;
    }

    const intervalId = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    // Cleanup function hủy interval khi unmount hoặc trước lần chạy effect tiếp theo
    return () => clearInterval(intervalId);
  }, [timer, onComplete]);

  return timer;
}