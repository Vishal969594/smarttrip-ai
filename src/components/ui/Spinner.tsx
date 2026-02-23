export interface SpinnerProps {
  size?: 'sm' | 'md';
}

export default function Spinner({ size = 'md' }: SpinnerProps) {
  const dim = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  return (
    <div
      className={[
        'inline-block',
        dim,
        'animate-spin rounded-full border-2 border-white/15 border-t-indigo-300/90'
      ].join(' ')}
      aria-label="Loading"
      role="status"
    />
  );
}
