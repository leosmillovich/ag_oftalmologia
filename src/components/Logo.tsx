interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Logo({ className = "", showText = true, size = 'md' }: LogoProps) {
  const sizes = {
    sm: { container: 'w-8 h-8', text: 'text-sm' },
    md: { container: 'w-12 h-12', text: 'text-lg' },
    lg: { container: 'w-16 h-16', text: 'text-xl' },
    xl: { container: 'w-20 h-20', text: 'text-2xl' }
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon */}
      <div className={`${currentSize.container} flex-shrink-0`}>
      </div>

      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span 
            className="tracking-wide"
            style={{ 
              fontFamily: 'var(--font-family-script)',
              fontWeight: '600',
              color: 'var(--brand-primary)',
              fontSize: size === 'sm' ? '16px' : size === 'md' ? '22px' : size === 'lg' ? '28px' : '32px'
            }}
          >
            Girotti Alejandra
          </span>
          <span 
            className="font-medium tracking-wider opacity-75"
            style={{ 
              fontFamily: 'var(--font-family-body)',
              color: 'var(--neutral-900)',
              fontSize: size === 'sm' ? '10px' : size === 'md' ? '12px' : size === 'lg' ? '14px' : '16px'
            }}
          >
            OFTALMOLOGÍA
          </span>
        </div>
      )}
    </div>
  );
}