import { createContext, useEffect, useState } from "react";
import { Outlet } from "react-router";

//service
import { getContactList, sortContacts } from "../services/contactServices";

//utils
import { getUnreadCount } from "../utils/getUnreadCount";

export const ContactContext = createContext();

function ContactContextProvider() {
    const [contacts, setContacts] = useState([])
    const [loadingContacts, setLoadingContacts] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            setContacts(getContactList())
            setLoadingContacts(false)
        }, 800)
    }, [])

    function getContactById(contact_id) {
        if (!contacts || loadingContacts) return

        return contacts.find((contact) => Number(contact.contact_id) === Number(contact_id))
    }

    function updateContactById(update_contact, contact_id) {
        if (!contacts || loadingContacts) return

        const contacts_updated = contacts.map((contact) => {
            if (Number(contact.contact_id) === Number(contact_id)) return update_contact
            return contact
        })
        setContacts(sortContacts(contacts_updated))
    }

    function addContact(contact_data) {
        setContacts((current_contacts) => {
            const contact_ids = current_contacts.map((contact) => contact.contact_id)
            const next_contact_id = contact_ids.length === 0 ? 1 : Math.max(...contact_ids) + 1

            const new_contact = {
                contact_id: next_contact_id,
                contact_name: contact_data.contact_name,
                contact_phone: contact_data.contact_phone,
                contact_avatar: '',
                last_message_created_at: new Date(),
                last_message_content: 'Sin mensajes todavía',
                last_message_status: 'SEEN',
                messages: []
            }

            return sortContacts([...current_contacts, new_contact])
        })
    }

    function markContactAsSeen(contact_id) {
        setContacts((current_contacts) => {
            let has_changes = false

            const contacts_updated = current_contacts.map((contact) => {
                if (Number(contact.contact_id) !== Number(contact_id)) return contact
                if (getUnreadCount(contact) === 0) return contact

                has_changes = true
                const messages_seen = contact.messages.map((message) => {
                    if (!message.send_by_me && message.message_status === "UNSEEN") {
                        return { ...message, message_status: "SEEN" }
                    }
                    return message
                })

                return { ...contact, last_message_status: "SEEN", messages: messages_seen }
            })

            if (!has_changes) return current_contacts

            return sortContacts(contacts_updated)
        })
    }

    const providerValues = {
        loadingContacts,
        contacts,
        getContactById,
        updateContactById,
        addContact,
        markContactAsSeen
    }

    return (
        <ContactContext.Provider
            value={providerValues}
        >
            <Outlet/>
        </ContactContext.Provider>
    )
}

/* Esta opción es para configurar un provider "a nivel de ruta" */

export default ContactContextProvider
