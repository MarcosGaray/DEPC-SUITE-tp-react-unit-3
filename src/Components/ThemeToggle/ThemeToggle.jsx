import { useContext } from 'react'
import { ThemeContext } from '../../Context/ThemeContext'

//style
import './ThemeToggle.css'

export default function ThemeToggle() {
    const { isDarkMode, toggleTheme } = useContext(ThemeContext)

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
        >
            {isDarkMode ? 'Modo claro' : 'Modo oscuro'}
        </button>
    )
}
