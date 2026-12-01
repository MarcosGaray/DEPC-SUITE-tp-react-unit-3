import { createContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeContextProvider({children}) {
    const [isDarkMode, setIsDarkMode] = useState(false);

    function toggleTheme() {
        setIsDarkMode((current_value) => !current_value)
    }

    return (
        <ThemeContext.Provider value={{isDarkMode, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

//El default se suele reservar para el provider
export default ThemeContextProvider
