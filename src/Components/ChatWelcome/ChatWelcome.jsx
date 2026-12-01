import { Link } from 'react-router'

//style
import './ChatWelcome.css'

export default function ChatWelcome() {
    return (
        <section className="chat-welcome">
            <span className="chat-welcome__logo">EC</span>
            <h1 className="chat-welcome__title">Bienvenido a EdgeChat</h1>
            <p className="chat-welcome__text">Elegí un chat de la lista para leer los mensajes y responder.</p>
            <p className="chat-welcome__hint">También podés buscar contactos por nombre o filtrar los chats con mensajes nuevos.</p>
            <Link to="/contact" className="button">Ver contactos</Link>
        </section>
    )
}
