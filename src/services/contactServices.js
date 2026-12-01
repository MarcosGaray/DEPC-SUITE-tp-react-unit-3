import contacts_data from "../data/contactData";

function sortContacts(contacts) {
    return [...contacts].sort((contact_a, contact_b) => {
        return contact_b.last_message_created_at.getTime() - contact_a.last_message_created_at.getTime()
    })
}

function getContactList() {
    return sortContacts(contacts_data)
}

function getContactById(id) {
    for (const contact of contacts_data) {
        if (Number(contact.contact_id) === Number(id)) {
            return contact;
        }
    }
}

export { 
    getContactList,
    getContactById,
    sortContacts,
}
