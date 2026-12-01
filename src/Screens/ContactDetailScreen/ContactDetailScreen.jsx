import { useContext, useEffect } from 'react'
import { Link } from 'react-router'

//Context
import { ContactContext } from '../../Context/ContactContext'
import { ContactDetailContext } from '../../Context/ContactDetailContext'

//Components
import ContactSidebar from '../../Components/ContactSidebar/ContactSidebar'
import ChatHeader from '../../Components/ChatHeader/ChatHeader'
import MessageList from '../../Components/MessageList/MessageList'
import NewMessageForm from '../../Components/NewMessageForm/NewMessageForm'

export default function ContactDetailScreen() {
    const { contact } = useContext(ContactDetailContext)
    const { loadingContacts, markContactAsSeen } = useContext(ContactContext)

    useEffect(() => {
        if (loadingContacts || !contact) return

        setTimeout(() => {
            markContactAsSeen(contact.contact_id)
        }, 0)
    }, [loadingContacts, contact, markContactAsSeen])

    return (
        <div className="app-layout app-layout--conversation">
            <div className="app-layout__sidebar">
                <ContactSidebar />
            </div>
            <main className="app-layout__main">
                {
                    loadingContacts && (
                        <section className="page-state">
                            <p className="page-state__text">Cargando conversación...</p>
                        </section>
                    )
                }
                {
                    !loadingContacts && !contact && (
                        <section className="page-state">
                            <h2 className="page-state__title">Chat no encontrado</h2>
                            <p className="page-state__text">El contacto que buscás no existe o ya no está disponible.</p>
                            <Link to="/" className="page-state__link">Volver a los chats</Link>
                        </section>
                    )
                }
                {
                    !loadingContacts && contact && (
                        <>
                            <ChatHeader contact={contact} />
                            <MessageList />
                            <NewMessageForm />
                        </>
                    )
                }
            </main>
        </div>
    )
}
