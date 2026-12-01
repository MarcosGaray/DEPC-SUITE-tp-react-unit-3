import { useContext } from 'react'
import { Link, useSearchParams } from 'react-router'

//Context
import { ContactContext } from '../../Context/ContactContext'

//Components
import ContactList from '../../Components/ContactList/ContactList'
import NewContactButton from '../../Components/NewContactButton/NewContactButton'
import ThemeToggle from '../../Components/ThemeToggle/ThemeToggle'

//utils
import { CONTACT_FILTERS, filterContacts } from '../../utils/filterContacts'

export default function ContactScreen() {
    const { contacts, loadingContacts } = useContext(ContactContext)
    const [search_params, setSearchParams] = useSearchParams()

    const query = search_params.get('q') || ''
    const filter = search_params.get('filter') || CONTACT_FILTERS.ALL

    const filtered_contacts = filterContacts(contacts, query, filter)

    const results_label = filtered_contacts.length === 1
        ? '1 contacto'
        : `${filtered_contacts.length} contactos`

    const has_filters = query !== '' || filter !== CONTACT_FILTERS.ALL

    function updateFilters(next_query, next_filter) {
        const next_params = {}

        if (next_query) next_params.q = next_query
        if (next_filter !== CONTACT_FILTERS.ALL) next_params.filter = next_filter

        setSearchParams(next_params, { replace: true })
    }

    function onUpdateQuery(event) {
        updateFilters(event.target.value, filter)
    }

    function resetFilters() {
        updateFilters('', CONTACT_FILTERS.ALL)
    }

    return (
        <div className="contacts-page">
            <div className="contacts-page__inner">
                <header className="contacts-page__header">
                    <Link to="/" className="contacts-page__back">Volver a los chats</Link>
                    <div className="contacts-page__top">
                        <div>
                            <h1 className="contacts-page__title">Contactos</h1>
                            <p className="contacts-page__count">
                                {loadingContacts ? 'Cargando contactos...' : results_label}
                            </p>
                        </div>
                        <div className="contacts-page__actions">
                            <NewContactButton
                                variant="primary"
                                disabled={loadingContacts}
                                onCreated={resetFilters}
                            />
                            <ThemeToggle />
                        </div>
                    </div>
                    <div className="contacts-page__filters">
                        <label className="contacts-page__label" htmlFor="contact-search">Buscar por nombre</label>
                        <input
                            id="contact-search"
                            className="contacts-page__input"
                            type="text"
                            value={query}
                            onChange={onUpdateQuery}
                            placeholder="Ej. Laura"
                        />
                        <div className="contacts-page__filter-group">
                            <button
                                type="button"
                                className={filter === CONTACT_FILTERS.ALL ? 'contacts-page__filter contacts-page__filter--active' : 'contacts-page__filter'}
                                onClick={() => updateFilters(query, CONTACT_FILTERS.ALL)}
                            >
                                Todos
                            </button>
                            <button
                                type="button"
                                className={filter === CONTACT_FILTERS.UNREAD ? 'contacts-page__filter contacts-page__filter--active' : 'contacts-page__filter'}
                                onClick={() => updateFilters(query, CONTACT_FILTERS.UNREAD)}
                            >
                                No leídos
                            </button>
                        </div>
                        {
                            has_filters && (
                                <button
                                    type="button"
                                    className="contacts-page__clear"
                                    onClick={resetFilters}
                                >
                                    Limpiar filtros
                                </button>
                            )
                        }
                    </div>
                </header>
                <section className="contacts-page__content">
                    {
                        loadingContacts
                            ? <p className="contact-list__state">Cargando contactos...</p>
                            : <ContactList contacts={filtered_contacts} emptyMessage="No se encontraron contactos con esos filtros." />
                    }
                </section>
            </div>
        </div>
    )
}
