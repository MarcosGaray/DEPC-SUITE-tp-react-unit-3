import React from 'react'
import { useState, useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'

export default function NewMessageForm() {
    const FIELD_NAMES = {
        NEW_MESSAGE : 'new_message',
    }

    /* Técnica de formulario controlado */
    /* Guardamos como es nuestro estado de formulario (Posible valor de reset) */
    const initialState = {
        [FIELD_NAMES.NEW_MESSAGE]: '',
    }

    /* Creamos el estado donde vamos a guardar nuestros valores de formulario */
    const [formState, setFormState] = useState(initialState)

    /* Esta funcion se llama cada vez que el input cambia de valor */
    const onUpdateInput = (e) => {
        //El event.target es el elemento del cual se disparo el evento
        setFormState((currentState) => {
            return {
                ...currentState,
                //e.target.name es el name del input (new_message)
                [e.target.name]: e.target.value
            }
        })
    }


    const {addNewMessage} = useContext(ContactDetailContext); 
    function sendMessage(e) {
        e.preventDefault();
        addNewMessage(formState[FIELD_NAMES.NEW_MESSAGE]);
        setFormState(initialState);
    }

    return (
        <form onSubmit={sendMessage}>
            <label htmlFor="">Ingresa tu mensaje</label>
            <textarea 
                name={FIELD_NAMES.NEW_MESSAGE}
                onChange={onUpdateInput}
                value={formState[FIELD_NAMES.NEW_MESSAGE]}>
            </textarea>
            <button>Enviar</button>
        </form>
    )
}
