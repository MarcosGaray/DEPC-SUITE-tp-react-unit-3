import { useContext, useState } from 'react'

//Context
import { ContactContext } from '../../Context/ContactContext'

//style
import './ContactFormModal.css'

const FIELD_NAMES = {
    CONTACT_NAME: 'contact_name',
    CONTACT_PHONE: 'contact_phone',
}

const INITIAL_STATE = {
    [FIELD_NAMES.CONTACT_NAME]: '',
    [FIELD_NAMES.CONTACT_PHONE]: '',
}

const MIN_PHONE_LENGTH = 6
const MAX_PHONE_LENGTH = 11

export default function ContactFormModal({
    onClose,
    onCreated,
}) {
    const { addContact } = useContext(ContactContext)
    const [form_state, setFormState] = useState(INITIAL_STATE)
    const [phone_error, setPhoneError] = useState(false)

    function sanitizePhone(value) {
        const numeric_characters = value.split('').filter((character) => {
            return character >= '0' && character <= '9'
        })

        return numeric_characters.join('').slice(0, MAX_PHONE_LENGTH)
    }

    function onUpdateInput(event) {
        const field_name = event.target.name
        let field_value = event.target.value

        if (field_name === FIELD_NAMES.CONTACT_PHONE) {
            field_value = sanitizePhone(field_value)
            setPhoneError(false)
        }

        setFormState((current_state) => {
            return {
                ...current_state,
                [field_name]: field_value
            }
        })
    }

    function addNewContact(event) {
        event.preventDefault()

        const contact_name = form_state[FIELD_NAMES.CONTACT_NAME].trim()
        const contact_phone = form_state[FIELD_NAMES.CONTACT_PHONE].trim()
        const phone_length_ok = contact_phone.length >= MIN_PHONE_LENGTH
            && contact_phone.length <= MAX_PHONE_LENGTH

        if (!contact_name || !phone_length_ok) {
            setPhoneError(true)
            return
        }

        addContact({ contact_name, contact_phone })
        setFormState(INITIAL_STATE)

        if (onCreated) onCreated()

        onClose()
    }

    const contact_name = form_state[FIELD_NAMES.CONTACT_NAME]
    const contact_phone = form_state[FIELD_NAMES.CONTACT_PHONE]
    const phone_length_ok = contact_phone.length >= MIN_PHONE_LENGTH
        && contact_phone.length <= MAX_PHONE_LENGTH

    return (
        <div className="contact-form-modal">
            <section className="contact-form-modal__panel">
                <header className="contact-form-modal__header">
                    <h2 className="contact-form-modal__title">Nuevo contacto</h2>
                    <button
                        type="button"
                        className="contact-form-modal__close"
                        onClick={onClose}
                    >
                        Cerrar
                    </button>
                </header>
                <form className="contact-form-modal__form" onSubmit={addNewContact}>
                    <div className="contact-form-modal__field">
                        <label className="contact-form-modal__label" htmlFor="contact-name">Nombre</label>
                        <input
                            id="contact-name"
                            className="contact-form-modal__input"
                            type="text"
                            name={FIELD_NAMES.CONTACT_NAME}
                            value={contact_name}
                            onChange={onUpdateInput}
                            placeholder="Ej. Laura"
                            required
                        />
                    </div>
                    <div className="contact-form-modal__field">
                        <label className="contact-form-modal__label" htmlFor="contact-phone">Teléfono</label>
                        <input
                            id="contact-phone"
                            className="contact-form-modal__input"
                            type="text"
                            name={FIELD_NAMES.CONTACT_PHONE}
                            value={contact_phone}
                            onChange={onUpdateInput}
                            placeholder="Ej. 1155550101"
                            minLength={MIN_PHONE_LENGTH}
                            maxLength={MAX_PHONE_LENGTH}
                            required
                        />
                        <p className={phone_error ? 'contact-form-modal__hint contact-form-modal__hint--error' : 'contact-form-modal__hint'}>
                            {
                                phone_error
                                    ? 'El teléfono debe tener entre 6 y 11 números.'
                                    : 'Solo números, entre 6 y 11.'
                            }
                        </p>
                    </div>
                    <div className="contact-form-modal__actions">
                        <button
                            type="button"
                            className="contact-form-modal__cancel"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="contact-form-modal__submit"
                            disabled={contact_name.trim() === '' || !phone_length_ok}
                        >
                            Agregar contacto
                        </button>
                    </div>
                </form>
            </section>
        </div>
    )
}
