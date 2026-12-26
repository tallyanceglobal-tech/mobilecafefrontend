// "AZ's" small on top, "Mobile Nation" as the main name.
export default function Wordmark({ size = 'md', className = '' }) {
  const big = size === 'lg' ? 'text-2xl' : 'text-lg sm:text-[1.35rem]';
  const small = size === 'lg' ? 'text-[11px]' : 'text-[9.5px] sm:text-[10.5px]';
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`${small} font-semibold uppercase tracking-[0.32em] text-gold-light`}>AZ’s</span>
      <span className={`${big} mt-1 font-display font-bold tracking-wide text-white`}>Mobile Nation</span>
    </span>
  );
}
