import { getInitials } from '../../utils/getInitials'

//style
import './ContactAvatar.css'

export default function ContactAvatar({
    contact,
    size = 'item',
}) {
    const avatar_class = size === 'header'
        ? 'contact-avatar contact-avatar--header'
        : 'contact-avatar'

    if (contact.contact_avatar) {
        return (
            <img
                className={avatar_class}
                src={contact.contact_avatar}
                alt={contact.contact_name}
                width={size === 'header' ? 40 : 49}
                height={size === 'header' ? 40 : 49}
            />
        )
    }

    return (
        <span className={avatar_class + ' contact-avatar--initials'}>
            {getInitials(contact.contact_name)}
        </span>
    )
}
