import contacts_data from "../data/contactData";

function getContactList() {
    return contacts_data;
}

function getContactById(id) {
    for (const contact of contacts_data) {
        if (Number(contact.contact_id) === Number(id)) {
            return contact;
        }
    }
}

/* function updateContact(update_contact,contact_id) {
    for (const contact of contacts_data) {
        if (Number(contact.contact_id) === Number(contact_id)) {
            return contact = update_contact;
        }
    }
}
 */


export { 
    getContactList,
    getContactById,
    //updateContact
}
