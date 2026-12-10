import { useMemo } from 'react';
import { twMerge } from 'tailwind-merge';

const sizeClasses = {
  xs: 'px-3 py-1.5 text-xs',
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
  xl: 'px-7 py-3.5 text-lg',
};

const variantClasses = {
  primary: 'bg-primary-500 text-white shadow-md shadow-primary-200 hover:bg-primary-600 focus:ring-primary-200',
  secondary: 'bg-secondary-600 text-white shadow-sm shadow-secondary-200 hover:bg-secondary-700 focus:ring-secondary-200',
  outline: 'border border-primary-300 bg-white text-primary-700 hover:border-primary-500 hover:bg-primary-50 focus:ring-primary-100',
  ghost: 'bg-white/0 text-secondary-700 hover:bg-white hover:text-primary-700 focus:ring-primary-100',
  danger: 'bg-error-600 hover:bg-error-700 focus:ring-error-500 text-white',
  success: 'bg-success-600 hover:bg-success-700 focus:ring-success-500 text-white',
};

const loadingSpinner = (
  <svg
    className="animate-spin h-5 w-5"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  className = '',
  onClick,
  type = 'button',
  ...props
}) => {
  const classes = useMemo(() => {
    return twMerge(
      'inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition-all duration-200',
      'focus:outline-none focus:ring-4 focus:ring-offset-0',

      variantClasses[variant],
      sizeClasses[size],
      block ? 'w-full' : '',
      (disabled || loading) ? 'cursor-not-allowed opacity-60 shadow-none' : 'cursor-pointer hover:-translate-y-0.5',
      className
    );
  }, [variant, size, block, disabled, loading, className]);

  // Handle icon and loading spinner positioning
  const renderContent = () => {
    if (loading) {
      return (
        <>
          {loadingSpinner}
          <span className="ml-2">{children}</span>
        </>
      );
    }

    if (icon) {
      return iconPosition === 'left' ? (
        <>
          <span className="mr-2">{icon}</span>
          {children}
        </>
      ) : (
        <>
          {children}
          <span className="ml-2">{icon}</span>
        </>
      );
    }

    return children;
  };

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={(e) => {
        if (!disabled && !loading && onClick) {
          onClick(e);
        }
      }}
      {...props}
    >
      {renderContent()}
    </button>
  );
};

export default Button;
