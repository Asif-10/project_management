import { useAppContext } from '../context/AppContext'
import { Moon, Sun } from 'lucide-react'

export default function Header() {
  const { darkMode, toggleDarkMode } = useAppContext()

  return (
    <header className="bg-gray-100 dark:bg-gray-800 shadow p-4 flex justify-between items-center">
      <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
        Project Manager
      </h1>
      <button
        onClick={toggleDarkMode}
        className="p-2 rounded bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 transition"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  )
}
