export function Button({ variant = 'primary', className = '', children, ...props }) {
  if (variant === 'secondary') {
    return (
      <button 
        className={`inline-flex items-center justify-center font-body text-text-secondary h-12 bg-transparent hover:text-accent hover:underline underline-offset-4 transition-all duration-300 ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button 
      className={`btn-premium inline-flex items-center justify-center bg-primary text-text-inverse font-body h-12 px-8 hover:bg-primary-light transition-all duration-400 tracking-wide ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
