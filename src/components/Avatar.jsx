export function Avatar({ name, size = 'normal' }) {
  return (
    <span className={size === 'large' ? 'avatar avatar--large' : 'avatar'} aria-hidden="true">
      {name.charAt(0)}
    </span>
  );
}
