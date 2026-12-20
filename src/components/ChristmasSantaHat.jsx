/**
 * Plush red velvet Santa hat accent image (transparent PNG).
 * Renders only when Christmas theme is active.
 */
export default function ChristmasSantaHat({ className = '', style = {} }) {
  return (
    <img
      src="/Images/christmas-santa-hat.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`kasa-santa-hat select-none pointer-events-none ${className}`}
      style={{
        filter: 'drop-shadow(0 8px 14px rgba(58, 8, 16, 0.34))',
        ...style,
      }}
    />
  );
}
