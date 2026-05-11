import { use, useContext, useEffect } from "react";
import { ContactDetailContext } from "../../Context/ContactDetailContext";
import { ContactContext } from "../../Context/ContactContext";
import MessageList from "../../Components/MessageList/MessageList";
import NewMessageForm from "../../Components/NewMessageForm/NewMessageForm";

export default function ContactDetailScreen() {
    const { contact } = useContext(ContactDetailContext);
    const { updateContactById } = useContext(ContactContext);
    
    console.log(contact);
    
    if(!contact) return (<p>No hay contactos</p>)
        
    //A los 3 segundos de ejecutarse quiero que el nombre del contacto cambie EJEMPLO

    const handleOnClick = () =>{
        updateContactById({...contact, contact_name: 'Pepe'}, contact.contact_id);
    }


    return (
        <div>
            <h1>Detalle de contacto</h1>
            <h2>{contact.contact_name}</h2>
            <button onClick={handleOnClick}>Cambiar nombre</button>
            <MessageList/>
            <NewMessageForm/>
        </div>
    )
}
