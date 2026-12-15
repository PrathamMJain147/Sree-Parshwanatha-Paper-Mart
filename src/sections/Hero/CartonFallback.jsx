/** Static carton shown until (or instead of) the 3D scene. */
export default function CartonFallback() {
  return (
    <div className="hero__fallback">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <path d="M60 170l140-70 140 70v140l-140 70-140-70z" fill="#c99a5e" />
        <path d="M60 170l140 70v140l-140-70z" fill="#a87a43" />
        <path d="M200 240l140-70v140l-140 70z" fill="#8f6534" />
        <path d="M60 170l140 70 140-70-140-70z" fill="#ddb57f" />
        <path d="M130 135l140 70" stroke="#f2c14e" strokeWidth="22" />
        <path d="M200 240v140" stroke="#f2c14e" strokeWidth="22" opacity=".85" />
      </svg>
    </div>
  );
}
