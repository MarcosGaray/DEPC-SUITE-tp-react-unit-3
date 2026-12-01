import { useContext, useState } from 'react'
import { Link } from 'react-router'

//Context
import { ContactContext } from '../../Context/ContactContext'

//Components
import ContactList from '../ContactList/ContactList'
import NewContactButton from '../NewContactButton/NewContactButton'
import ThemeToggle from '../ThemeToggle/ThemeToggle'

//utils
import { CONTACT_FILTERS, filterContacts } from '../../utils/filterContacts'

//style
import './ContactSidebar.css'

export default function ContactSidebar() {
    const { contacts, loadingContacts } = useContext(ContactContext)
    const [search_text, setSearchText] = useState('')
    const [filter, setFilter] = useState(CONTACT_FILTERS.ALL)

    const filtered_contacts = filterContacts(contacts, search_text, filter)
    const has_filters = search_text !== '' || filter !== CONTACT_FILTERS.ALL
    const empty_message = has_filters
        ? 'No se encontraron chats con esos filtros.'
        : 'No hay chats todavía.'

    function onUpdateSearch(event) {
        setSearchText(event.target.value)
    }

    return (
        <aside className="contact-sidebar">
            <header className="contact-sidebar__header">
                <div className="contact-sidebar__brand">
                    <span className="contact-sidebar__logo">EC</span>
                    <p className="contact-sidebar__title">EdgeChat</p>
                </div>
                <ThemeToggle />
            </header>
            <div className="contact-sidebar__search">
                <label className="contact-sidebar__label" htmlFor="chat-search">Buscar un chat</label>
                <input
                    id="chat-search"
                    className="contact-sidebar__input"
                    type="text"
                    value={search_text}
                    onChange={onUpdateSearch}
                    placeholder="Buscar o iniciar un chat"
                />
            </div>
            <div className="contact-sidebar__chips">
                <button
                    type="button"
                    className={filter === CONTACT_FILTERS.ALL ? 'contact-sidebar__chip contact-sidebar__chip--active' : 'contact-sidebar__chip'}
                    onClick={() => setFilter(CONTACT_FILTERS.ALL)}
                >
                    Todos
                </button>
                <button
                    type="button"
                    className={filter === CONTACT_FILTERS.UNREAD ? 'contact-sidebar__chip contact-sidebar__chip--active' : 'contact-sidebar__chip'}
                    onClick={() => setFilter(CONTACT_FILTERS.UNREAD)}
                >
                    No leídos
                </button>
                <NewContactButton
                    variant="chip"
                    disabled={loadingContacts}
                    onCreated={() => {
                        setSearchText('')
                        setFilter(CONTACT_FILTERS.ALL)
                    }}
                />
                <Link to="/contact" className="contact-sidebar__chip contact-sidebar__link">Contactos</Link>
                <Link to="/soporte" className="contact-sidebar__chip contact-sidebar__link">Ayuda</Link>
            </div>
            <div className="contact-sidebar__body">
                {
                    loadingContacts
                        ? <p className="contact-sidebar__state">Cargando chats...</p>
                        : <ContactList contacts={filtered_contacts} emptyMessage={empty_message} />
                }
            </div>
        </aside>
    )
}
