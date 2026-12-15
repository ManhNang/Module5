import useCountdown from '../hooks/useCountdown';

export default function Timer({ initialSeconds, onComplete }) {
  const timer = useCountdown(initialSeconds, onComplete);

  return (
    <div>
      <h2>Count down from {timer}</h2>
    </div>
  );
}