import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const navItemClass = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition ${
      isActive ? 'bg-gray-300 dark:bg-gray-800 font-semibold' : ''
    }`

  return (
    <aside className="w-60 bg-gray-50 dark:bg-gray-900 p-4 border-r border-gray-200 dark:border-gray-700 hidden md:block">
      <nav className="space-y-2">
        <NavLink to="/dashboard" className={navItemClass}>
          Dashboard
        </NavLink>
        <NavLink to="/projects" className={navItemClass}>
          Projects
        </NavLink>
        <NavLink to="/tasks" className={navItemClass}>
          Tasks
        </NavLink>
      </nav>
    </aside>
  )
}
