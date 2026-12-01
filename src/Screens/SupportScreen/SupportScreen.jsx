import { Link } from 'react-router'

//Components
import ThemeToggle from '../../Components/ThemeToggle/ThemeToggle'

export default function SupportScreen() {
    return (
        <div className="support-page">
            <div className="support-page__inner">
                <header className="support-page__header">
                    <Link to="/" className="support-page__back">Volver a los chats</Link>
                    <ThemeToggle />
                </header>
                <main className="support-page__content">
                    <h1 className="support-page__title">Ayuda</h1>
                    <p className="support-page__intro">
                        EdgeChat reúne tus conversaciones en un solo lugar.
                        Desde acá podés consultar las dudas más comunes.
                    </p>
                    <section className="support-page__section">
                        <h2 className="support-page__subtitle">Preguntas frecuentes</h2>
                        <ul className="support-page__list">
                            <li className="support-page__item">
                                <h3 className="support-page__question">¿Cómo envío un mensaje?</h3>
                                <p className="support-page__answer">
                                    Abrí un chat desde la bandeja, escribí en el campo “Mensaje”
                                    y presioná “Enviar”.
                                </p>
                            </li>
                            <li className="support-page__item">
                                <h3 className="support-page__question">¿Cómo agrego un contacto?</h3>
                                <p className="support-page__answer">
                                    Usá “+ Nuevo” en la barra lateral o “Nuevo contacto” en la
                                    página de contactos. El nombre y el teléfono son obligatorios.
                                </p>
                            </li>
                            <li className="support-page__item">
                                <h3 className="support-page__question">¿Qué significa el número verde?</h3>
                                <p className="support-page__answer">
                                    Es la cantidad de mensajes que todavía no leíste. Se quita
                                    al abrir la conversación.
                                </p>
                            </li>
                            <li className="support-page__item">
                                <h3 className="support-page__question">¿Se guardan los mensajes al recargar?</h3>
                                <p className="support-page__answer">
                                    No. Los contactos y mensajes son datos de prueba que se cargan
                                    cada vez que abrís la aplicación.
                                </p>
                            </li>
                            <li className="support-page__item">
                                <h3 className="support-page__question">¿Cómo cambio el tema?</h3>
                                <p className="support-page__answer">
                                    Usá el botón “Modo oscuro” o “Modo claro” que aparece en la
                                    barra lateral y en esta página.
                                </p>
                            </li>
                        </ul>
                    </section>
                    <section className="support-page__section">
                        <h2 className="support-page__subtitle">Cómo buscar un contacto</h2>
                        <ul className="support-page__steps">
                            <li>Entrá a “Contactos” desde la barra lateral.</li>
                            <li>Escribí el nombre en el buscador.</li>
                            <li>Usá “No leídos” para ver solo los chats con mensajes nuevos.</li>
                        </ul>
                    </section>
                    <Link to="/contact" className="button">Ver contactos</Link>
                </main>
            </div>
        </div>
    )
}
