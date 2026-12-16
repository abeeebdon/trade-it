import JompShopLogo from '@/assets/JompShopIcon';

type Props = {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
};

const sizeMap = {
  sm: 'w-6 h-6 border-2',
  md: 'w-10 h-10 border-[3px]',
  lg: 'w-16 h-16 border-4',
  xl: 'w-30 h-30 border-8',
};

export const Loading = ({ className, size = 'lg' }: Props) => {
  return (
    <div
      className={`rounded-full animate-spin border-solid border-primary border-t-transparent ${sizeMap[size]} ${className ?? ''}`}
    />
  );
};

export const LogoLoader = ({ className }: { className?: string }) => {
  return (
    <div className={`relative grid place-items-center ${className ?? ''}`}>
      {/* Expanding background halos */}
      <span
        aria-hidden
        className="logo-ripple pointer-events-none absolute size-20 rounded-2xl bg-primary/20"
      />
      <span
        aria-hidden
        className="logo-ripple logo-ripple-delay pointer-events-none absolute size-20 rounded-2xl bg-primary/20"
      />

      <JompShopLogo className="relative size-20 animate-pulse" />
    </div>
  );
};

type PageLoadingProps = {
  className?: string;
  message?: string;
};

export const PageLoading = ({ className, message }: PageLoadingProps) => {
  return (
    <div
      className={`flex flex-col items-center justify-center min-h-[60vh] gap-4 ${className ?? ''}`}
    >
      <LogoLoader />
      {message && <p className="text-muted text-sm animate-pulse">{message}</p>}
    </div>
  );
};
