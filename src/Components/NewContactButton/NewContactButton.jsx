import { useState } from 'react'

//Components
import ContactFormModal from '../ContactFormModal/ContactFormModal'

//style
import './NewContactButton.css'

export default function NewContactButton({
    variant = 'chip',
    onCreated,
    disabled = false,
}) {
    const [is_open, setIsOpen] = useState(false)

    const button_class = variant === 'primary'
        ? 'new-contact-button new-contact-button--primary'
        : 'new-contact-button new-contact-button--chip'

    const button_label = variant === 'primary' ? 'Nuevo contacto' : '+ Nuevo'

    return (
        <>
            <button
                type="button"
                className={button_class}
                onClick={() => setIsOpen(true)}
                disabled={disabled}
            >
                {button_label}
            </button>
            {
                is_open && (
                    <ContactFormModal
                        onClose={() => setIsOpen(false)}
                        onCreated={onCreated}
                    />
                )
            }
        </>
    )
}
