export function Card({ children, className = '', interactive = false, ...props }) {
  return (
    <div
      className={[
        'bg-light-cream border border-earthy-brown/20 rounded-xl shadow-(--shadow-warm-sm)',
        interactive ? 'transition-shadow hover:shadow-(--shadow-warm-md)' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-5 py-4 border-b border-earthy-brown/15 ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-5 py-3.5 border-t border-earthy-brown/15 bg-warm-cream/35 rounded-b-xl ${className}`}>
      {children}
    </div>
  );
}
