import { useContext } from 'react'

//Context
import { ContactDetailContext } from '../../Context/ContactDetailContext'

//Components
import Message from '../Message/Message'

//utils
import { getFormatDay } from '../../utils/formatDate'

//style
import './MessageList.css'

export default function MessageList() {
    const { contact } = useContext(ContactDetailContext)

    if (!contact) return null

    const messages = contact.messages

    if (!messages || messages.length === 0) return (
        <p className="message-list__empty">Todavía no hay mensajes. Escribí el primero.</p>
    )

    const message_items = []
    let current_day = ''

    messages.forEach((message) => {
        const day_label = getFormatDay(message.message_created_at)

        if (day_label !== current_day) {
            current_day = day_label
            message_items.push(
                <li key={`day-${message.message_id}`} className="message-list__date">{day_label}</li>
            )
        }

        message_items.push(
            <Message key={message.message_id} message={message} />
        )
    })

    return (
        <ul className="message-list">
            {message_items}
        </ul>
    )
}
