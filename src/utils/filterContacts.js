import { getUnreadCount } from './getUnreadCount'

export const CONTACT_FILTERS = {
    ALL: 'todos',
    UNREAD: 'no-leidos',
}

export function filterContacts(contacts, query, filter) {
    return (contacts || []).filter((contact) => {
        const matches_query = contact.contact_name.toLowerCase().includes(query.toLowerCase())
        const matches_filter = filter === CONTACT_FILTERS.UNREAD
            ? getUnreadCount(contact) > 0
            : true

        return matches_query && matches_filter
    })
}
