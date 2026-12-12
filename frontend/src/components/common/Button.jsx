export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled,
  icon,
  href,
}) {
  const cls = `btn btn-${variant}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {icon && <i className={icon}></i>}
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {icon && <i className={icon}></i>}
      {children}
    </button>
  );
}