import { createContext, useContext } from "react";
import { Outlet, useParams } from "react-router";
import { ContactContext } from "./ContactContext";

export const ContactDetailContext = createContext();

function ContactDetailContextProvider() {
    const { getContactById, updateContactById } = useContext(ContactContext);

    // esto permite obtener el parametro de la url
    const { contact_id } = useParams();

    const contact = getContactById(contact_id);

    function addNewMessage(new_message_text) {
        if (!contact) return

        const messages = contact.messages || []
        const new_message = {
            message_id: messages.length + 1,
            message_content: new_message_text,
            message_status: "UNSEEN",
            message_created_at: new Date(),
            send_by_me: true
        }

        updateContactById({
            ...contact,
            last_message_content: new_message_text,
            last_message_created_at: new_message.message_created_at,
            last_message_status: "SEEN",
            messages: [...messages, new_message]
        }, contact_id)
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
