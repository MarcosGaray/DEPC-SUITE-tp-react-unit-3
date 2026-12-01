import ContactSidebar from '../../Components/ContactSidebar/ContactSidebar'
import ChatWelcome from '../../Components/ChatWelcome/ChatWelcome'

export default function HomeScreen() {
    return (
        <div className="app-layout">
            <div className="app-layout__sidebar">
                <ContactSidebar />
            </div>
            <main className="app-layout__main">
                <ChatWelcome />
            </main>
        </div>
    )
}
