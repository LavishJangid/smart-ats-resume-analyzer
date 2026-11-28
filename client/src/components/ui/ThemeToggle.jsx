import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme} className={className}>
      {isDark ? 'Light' : 'Dark'}
    </button>
  );
}

export default ThemeToggle;
