import { createContext } from "react";
import { useState, useEffect } from "react";
import { Outlet } from "react-router";

//service
import { 
    getContactList,
/*     updateContact */
} from "../services/contactServices";

export const ContactContext = createContext();

function ContactContextProvider() {
    const [contacts, setContacts] = useState([])
    const [loadingContacts, setLoadingContacts] = useState(true)

    function loadContacts () {
        setLoadingContacts(true)
        setTimeout(()=>{
            const contact_list_response = getContactList()
            setContacts(contact_list_response)
            setLoadingContacts(false)
        }, 2000)
    }

    useEffect(() => {
        loadContacts()
    }, [])

    console.log(
        'Cargando', loadingContacts,
        '\nContact list', contacts
    );

    function getContactById(contact_id) {
        if(!contacts || loadingContacts) return

        return contacts.find(contact => Number(contact.contact_id) === Number(contact_id))
    }

    function updateContactById(update_contact,contact_id) {
        if(!contacts || loadingContacts) return

        const contactsUpdated = [...contacts].map(contact => {
            if(Number(contact.contact_id) === Number(contact_id)) return update_contact
            return contact
        })
        setContacts(contactsUpdated)

        /* updateContact(update_contact,contact_id);
        loadContacts(); */

    }
    
    const providerValues = {
        loadingContacts,
        contacts,
        loadContacts,
        getContactById,
        updateContactById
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