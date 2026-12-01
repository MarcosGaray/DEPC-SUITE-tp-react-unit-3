import { useContext } from "react"
import { Route, Routes } from "react-router"

//Screens
import HomeScreen from "./Screens/HomeScreen/HomeScreen"
import ContactScreen from "./Screens/ContactScreen/ContactScreen"
import ContactDetailScreen from "./Screens/ContactDetailScreen/ContactDetailScreen"
import SupportScreen from "./Screens/SupportScreen/SupportScreen"

//Context
import ContactContextProvider from "./Context/ContactContext"
import ContactDetailContextProvider from "./Context/ContactDetailContext"
import { ThemeContext } from "./Context/ThemeContext"

//style
import "./App.css"

function App() {
    const { isDarkMode } = useContext(ThemeContext)

    return (
        <div className={isDarkMode ? "app app--dark" : "app"}>
            <Routes>
                {/* ContactContext config */}
                <Route element={<ContactContextProvider />}>
                    <Route
                        path="/"
                        element={
                            <HomeScreen />
                        }
                    />
                    <Route
                        path="/contact"
                        element={
                            <ContactScreen />
                        }
                    />
                    <Route
                        path="/soporte"
                        element={
                            <SupportScreen />
                        }
                    />
                    <Route
                        path="/contact/:contact_id"
                        element={<ContactDetailContextProvider />}>
                        <Route
                            index
                            element={
                                <ContactDetailScreen />
                            }
                        />
                    </Route>
                    <Route path="*" element={<HomeScreen />} />
                </Route>
            </Routes>
        </div>
    )
}

export default App
