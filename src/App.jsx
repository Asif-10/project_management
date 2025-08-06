import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import AppRouter from './router/AppRouter'
import { useAppContext } from './context/AppContext'

export default function App() {
  const { darkMode } = useAppContext()

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
        <Header />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-4 overflow-y-auto">
            <AppRouter />
          </main>
        </div>
        <Footer />
      </div>
    </div>
  )
}
