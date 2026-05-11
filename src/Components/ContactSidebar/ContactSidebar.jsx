import { useEffect, useState } from 'react'
import { getContactList } from '../../services/contactServices'
import ContactList from '../ContactList/ContactList'

export default function ContactSidebar() {
    

    return (
        <div>
            <ContactList />
        </div>
    )
}
