type ThemeToggleProps = {
  isDark: boolean;
  onToggle: () => void;
};

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <div className={`theme-toggle-track ${isDark ? "is-dark" : ""}`} />
      <span className={`theme-toggle-option ${!isDark ? "active" : ""}`}>
        ☀️ Light
      </span>
      <span className={`theme-toggle-option ${isDark ? "active" : ""}`}>
        🌙 Dark
      </span>
    </button>
  );
}
