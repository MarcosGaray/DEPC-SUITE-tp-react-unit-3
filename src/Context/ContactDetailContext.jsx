import { use, useContext, createContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { ContactContext } from "./ContactContext";
import { Outlet } from "react-router";

export const ContactDetailContext = createContext();

function ContactDetailContextProvider() {
    const { getContactById, updateContactById } = useContext(ContactContext);

    // esto permite obtener el parametro de la url
    const { contact_id } = useParams();

    const contact = getContactById(contact_id);

    function addNewMessage(new_message_text) {
        const new_message = {
            message_id: contact.messages.length + 1,
            message_content: new_message_text,
            message_status: 'UNSEEN',
            message_created_at: new Date(),
            send_by_me: true
        }

        updateContactById({...contact, messages: [...contact.messages, new_message]}, contact_id);
    }

    const providerValues = {
        contact,
        addNewMessage
    }
    return (
        <ContactDetailContext.Provider value={providerValues}>
            <Outlet />
        </ContactDetailContext.Provider>
    )
}

export default ContactDetailContextProvider