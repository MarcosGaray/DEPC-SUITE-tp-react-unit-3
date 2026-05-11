import { Route, Routes } from "react-router"
import { useState } from "react"
import HomeScreen from "./Screens/HomeScreen/HomeScreen"
import ContactScreen from "./Screens/ContactScreen/ContactScreen"
import ContactDetailScreen from "./Screens/ContactDetailScreen/ContactDetailScreen"
import ContactContextProvider from "./Context/ContactContext"
import ContactDetailContextProvider from "./Context/ContactDetailContext"

function App() {
    return (
        <>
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
                    path="/contact/:contact_id"
                    element={<ContactDetailContextProvider />}>
                    <Route
                        path="/contact/:contact_id"
                        element={
                            <ContactDetailScreen />
                        }
                    />
                </Route>
            </Route>
            <Route
                path="/contact"
                element={
                    <ContactScreen />
                }
            />
            
        </Routes>

        </>
    )
}

export default App
