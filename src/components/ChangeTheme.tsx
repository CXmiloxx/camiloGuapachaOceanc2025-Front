import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';

export default function ChangeTheme() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex justify-end items-center w-full p-2">
      <button
        onClick={toggleTheme}
        className={`
          flex items-center gap-2 px-5 py-2 rounded-xl shadow-md border-2 transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-blue-400
          ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 border-gray-600 text-blue-200 hover:from-gray-800 hover:to-gray-600'
              : 'bg-gradient-to-r from-blue-100 via-white to-blue-200 border-blue-200 text-blue-800 hover:from-blue-200 hover:to-blue-100'
          }
        `}
        aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      >
        <span
          className={`
            flex items-center justify-center rounded-full p-1 transition-colors
            ${
              theme === 'dark'
                ? 'bg-yellow-400/20'
                : 'bg-blue-500/10'
            }
          `}
        >
          {theme === 'dark' ? (
            <FaSun size={22} className="text-yellow-300 drop-shadow" />
          ) : (
            <FaMoon size={22} className="text-blue-500 drop-shadow" />
          )}
        </span>
        <span
          className={`
            font-semibold text-base tracking-tight transition-colors
            ${
              theme === 'dark'
                ? 'text-yellow-200'
                : 'text-blue-700'
            }
          `}
        >
          {theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
        </span>
      </button>
    </div>
  );
}
