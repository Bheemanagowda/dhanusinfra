import Icon from './Icon';

/**
 * Image block with a styled fallback.
 * If the photo at `src` is missing, the gradient + blueprint grid (and optional
 * icon) shows instead, so the layout always looks intentional.
 */
export default function Photo({
  src,
  alt,
  tone = 'from-[#2a2925] to-[#6f675a]',
  icon,
  className = '',
  innerClassName = '',
  innerRef,
}) {
  return (
    <div role="img" aria-label={alt} className={`relative overflow-hidden bg-gradient-to-br ${tone} ${className}`}>
      <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden="true" />
      {icon && (
        <div className="absolute inset-0 grid place-items-center text-concrete/25" aria-hidden="true">
          <Icon name={icon} className="h-1/3 max-h-28 w-1/3 max-w-28" strokeWidth={1} />
        </div>
      )}
      <div
        ref={innerRef}
        className={`absolute inset-0 bg-cover bg-center will-change-transform ${innerClassName}`}
        style={{ backgroundImage: src ? `url(${src})` : undefined }}
        aria-hidden="true"
      />
    </div>
  );
}
