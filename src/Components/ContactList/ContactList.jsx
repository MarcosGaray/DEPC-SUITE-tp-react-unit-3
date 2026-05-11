import { useContext } from 'react'

//Components
import ContactItem from '../ContactItem/ContactItem'

//Context
import { ContactContext } from '../../Context/ContactContext'

export default function ContactList() {
    const { contacts, loadingContacts } = useContext(ContactContext);
    
    if (loadingContacts) return (
        <div>
            <p>Loading...</p>
        </div>
    )

    if (!contacts || contacts.length === 0) return (
        <div>
            <p>No hay contactos en los chats</p>
        </div>
    )

    return (
        <div>
            {
                contacts.map((contact) => {
                    return <ContactItem 
                                key={contact.contact_id} 
                                contact={contact} 
                            />;
                })
            }
        </div>
    )
}
