import { Link, useParams } from 'react-router'

//Components
import ContactAvatar from '../ContactAvatar/ContactAvatar'

//utils
import { getFormatListDate } from '../../utils/formatDate'
import { getUnreadCount } from '../../utils/getUnreadCount'

//style
import './ContactItem.css'

export default function ContactItem({
    contact,
}) {
    const { contact_id } = useParams()
    const is_active = Number(contact_id) === Number(contact.contact_id)
    const unread_count = getUnreadCount(contact)

    return (
        <li className="contact-item">
            <Link
                to={`/contact/${contact.contact_id}`}
                className={is_active ? 'contact-item__link contact-item__link--active' : 'contact-item__link'}
            >
                <ContactAvatar contact={contact} />
                <div className="contact-item__body">
                    <div className="contact-item__top">
                        <p className="contact-item__name">{contact.contact_name}</p>
                        <span className="contact-item__time">{getFormatListDate(contact.last_message_created_at)}</span>
                    </div>
                    <div className="contact-item__bottom">
                        <p className="contact-item__message">{contact.last_message_content}</p>
                        {
                            unread_count > 0 && (
                                <span className="contact-item__badge">{unread_count}</span>
                            )
                        }
                    </div>
                </div>
            </Link>
        </li>
    )
}
