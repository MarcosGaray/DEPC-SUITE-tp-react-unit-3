import { useContext, useState } from 'react'

//Context
import { ContactDetailContext } from '../../Context/ContactDetailContext'

//style
import './NewMessageForm.css'

const FIELD_NAMES = {
    NEW_MESSAGE: 'new_message',
}

const INITIAL_STATE = {
    [FIELD_NAMES.NEW_MESSAGE]: '',
}

export default function NewMessageForm() {
    const { addNewMessage } = useContext(ContactDetailContext)

    /* Estado del formulario controlado */
    const [form_state, setFormState] = useState(INITIAL_STATE)

    /* Se ejecuta cada vez que el textarea cambia de valor */
    function onUpdateInput(event) {
        setFormState((current_state) => {
            return {
                ...current_state,
                [event.target.name]: event.target.value
            }
        })
    }

    function sendCurrentMessage() {
        const message_text = form_state[FIELD_NAMES.NEW_MESSAGE].trim()

        if (!message_text) return

        addNewMessage(message_text)
        setFormState(INITIAL_STATE)
    }

    function sendMessage(event) {
        event.preventDefault()
        sendCurrentMessage()
    }

    function onKeyDown(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            sendCurrentMessage()
        }
    }

    const message_text = form_state[FIELD_NAMES.NEW_MESSAGE]

    return (
        <form className="new-message-form" onSubmit={sendMessage}>
            <label className="new-message-form__label" htmlFor="new-message">Mensaje</label>
            <div className="new-message-form__row">
                <textarea
                    id="new-message"
                    className="new-message-form__input"
                    name={FIELD_NAMES.NEW_MESSAGE}
                    onChange={onUpdateInput}
                    onKeyDown={onKeyDown}
                    placeholder="Escribí un mensaje"
                    required
                    rows={2}
                    value={message_text}
                />
                <button
                    type="submit"
                    className="new-message-form__submit"
                    disabled={message_text.trim() === ''}
                >
                    Enviar
                </button>
            </div>
        </form>
    )
}
