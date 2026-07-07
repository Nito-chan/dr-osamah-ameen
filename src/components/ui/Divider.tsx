interface DividerProps {
  showMotto?: boolean;
  className?: string;
}

export function Divider({ showMotto = true, className = '' }: DividerProps) {
  return (
    <div className={`divider-rule my-12 md:my-16 ${className}`}>
      {showMotto && <span>العزم منا</span>}
    </div>
  );
}
