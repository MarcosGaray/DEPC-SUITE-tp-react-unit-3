import { Link } from 'react-router'

//Components
import ContactAvatar from '../ContactAvatar/ContactAvatar'

//utils
import { getFormatDate } from '../../utils/formatDate'
import { getFormatPhone } from '../../utils/formatPhone'

//style
import './ChatHeader.css'

export default function ChatHeader({
    contact,
}) {
    const contact_status = contact.contact_phone
        ? getFormatPhone(contact.contact_phone)
        : `Última actividad: ${getFormatDate(contact.last_message_created_at)}`

    return (
        <header className="chat-header">
            <Link to="/" className="chat-header__back">Volver</Link>
            <ContactAvatar contact={contact} size="header" />
            <div className="chat-header__info">
                <h1 className="chat-header__name">{contact.contact_name}</h1>
                <p className="chat-header__status">{contact_status}</p>
            </div>
        </header>
    )
}
