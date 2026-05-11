import { Link } from 'react-router';

//Context
import { useContext } from 'react';
import { ThemeContext } from '../../Context/ThemeContext';

//style
import './ContactItem.css'

export default function ContactItem({
    contact,
}) {
    const { isDarkMode } = useContext(ThemeContext);
    const { last_message_created_at } = contact

    function parseDate(date) {
        return date.toLocaleString('es-ES', { hour: 'numeric', minute: 'numeric' });
    }

    return (
        /* El ancla regarga la página 
            Con Link... SPA= SINGLE PAGE APPLICATION
        */
        <Link 
            to={`/contact/${contact.contact_id}`}
            className={isDarkMode ? 'dark-mode' : ''}>
            <h3>{contact.contact_name}</h3>
            <img src={contact.contact_avatar} alt={contact.contact_name} width={50}/>
            <p>{contact.last_message_content}</p>
            <p>{parseDate(last_message_created_at)}</p>
        </Link>
    )
}
