import ContactItem from '../ContactItem/ContactItem'

//style
import './ContactList.css'

export default function ContactList({
    contacts,
    emptyMessage = 'No hay chats todavía',
}) {
    if (!contacts || contacts.length === 0) return (
        <p className="contact-list__state">{emptyMessage}</p>
    )

    return (
        <ul className="contact-list">
            {
                contacts.map((contact) => {
                    return <ContactItem 
                                key={contact.contact_id} 
                                contact={contact} 
                            />;
                })
            }
        </ul>
    )
}
