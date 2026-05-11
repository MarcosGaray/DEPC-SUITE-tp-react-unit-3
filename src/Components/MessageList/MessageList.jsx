import Message from "../Message/Message"
import { useContext } from "react"
import { ContactDetailContext } from "../../Context/ContactDetailContext"

export default function MessageList({})
{
    const { contact } = useContext(ContactDetailContext);

    const { messages } = contact
    
    if (!messages || messages.length === 0) return (<p>No hay mensajes</p>)

    console.log(messages);
    
    return (
        <div>
            <h3>Lista de mensajes</h3>
            {
                messages.map((message) => {
                    return <Message 
                                key={message.message_id} 
                                message={message} 
                            />
                })
            }
        </div>
    )
}
