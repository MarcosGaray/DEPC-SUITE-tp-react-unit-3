import ahsoka_avatar from '../assets/avatars/ahsoka.png'
import chewbacca_avatar from '../assets/avatars/chewbacca.png'
import han_avatar from '../assets/avatars/han.png'
import laura_avatar from '../assets/avatars/laura.png'
import leia_avatar from '../assets/avatars/leia.png'
import luke_avatar from '../assets/avatars/luke.png'
import yoda_avatar from '../assets/avatars/yoda.png'

const contacts_data = [
    {
        contact_id: 1,
        contact_name: 'Laura',
        contact_phone: '1155550101',
        contact_avatar: laura_avatar,
        last_message_created_at: new Date('2026-11-02T09:42:00'),
        last_message_content: '¿Nos vemos el jueves?',
        last_message_status: 'UNSEEN', /* 'SEEN' | 'UNSEEN' */
        messages: [
            {
                message_id: 1,
                message_content: 'Buen día, ¿cómo va el TP?',
                message_status: 'SEEN', /* 'SEEN' | 'UNSEEN' */
                message_created_at: new Date('2026-11-02T09:35:00'),
                send_by_me: false
            },
            {
                message_id: 2,
                message_content: 'Ya casi termino las pantallas',
                message_status: 'SEEN',
                message_created_at: new Date('2026-11-02T09:37:00'),
                send_by_me: true
            },
            {
                message_id: 3,
                message_content: '¿Nos vemos el jueves?',
                message_status: 'UNSEEN',
                message_created_at: new Date('2026-11-02T09:42:00'),
                send_by_me: false
            },
        ]
    },
    {
        contact_id: 2,
        contact_name: 'Leia',
        contact_phone: '1155550102',
        contact_avatar: leia_avatar,
        last_message_created_at: new Date('2026-11-02T08:05:00'),
        last_message_content: 'Te paso el diseño en un rato',
        last_message_status: 'UNSEEN',
        messages: [
            {
                message_id: 1,
                message_content: '¿Tenés el repositorio actualizado?',
                message_status: 'SEEN',
                message_created_at: new Date('2026-11-02T07:58:00'),
                send_by_me: false
            },
            {
                message_id: 2,
                message_content: 'Sí, recién subí los cambios',
                message_status: 'SEEN',
                message_created_at: new Date('2026-11-02T08:02:00'),
                send_by_me: true
            },
            {
                message_id: 3,
                message_content: 'Te paso el diseño en un rato',
                message_status: 'UNSEEN',
                message_created_at: new Date('2026-11-02T08:05:00'),
                send_by_me: false
            },
        ]
    },
    {
        contact_id: 3,
        contact_name: 'Yoda',
        contact_phone: '1155550103',
        contact_avatar: yoda_avatar,
        last_message_created_at: new Date('2026-11-01T20:15:00'),
        last_message_content: 'Mucho por aprender todavía tienes',
        last_message_status: 'SEEN',
        messages: [
            {
                message_id: 1,
                message_content: '¿Puedo hacer una consulta?',
                message_status: 'SEEN',
                message_created_at: new Date('2026-11-01T20:05:00'),
                send_by_me: true
            },
            {
                message_id: 2,
                message_content: 'Preguntar siempre debes',
                message_status: 'SEEN',
                message_created_at: new Date('2026-11-01T20:10:00'),
                send_by_me: false
            },
            {
                message_id: 3,
                message_content: 'Gracias, maestro',
                message_status: 'SEEN',
                message_created_at: new Date('2026-11-01T20:12:00'),
                send_by_me: true
            },
            {
                message_id: 4,
                message_content: 'Mucho por aprender todavía tienes',
                message_status: 'SEEN',
                message_created_at: new Date('2026-11-01T20:15:00'),
                send_by_me: false
            },
        ]
    },
    {
        contact_id: 4,
        contact_name: 'Luke',
        contact_phone: '1155550104',
        contact_avatar: luke_avatar,
        last_message_created_at: new Date('2026-10-31T18:40:00'),
        last_message_content: 'Dale, te aviso cuando llegue',
        last_message_status: 'SEEN',
        messages: [
            {
                message_id: 1,
                message_content: '¿Llegaste a la clase?',
                message_status: 'SEEN',
                message_created_at: new Date('2026-10-31T18:30:00'),
                send_by_me: false
            },
            {
                message_id: 2,
                message_content: 'Dale, te aviso cuando llegue',
                message_status: 'SEEN',
                message_created_at: new Date('2026-10-31T18:40:00'),
                send_by_me: true
            },
        ]
    },
    {
        contact_id: 5,
        contact_name: 'Chewbacca',
        contact_phone: '1155550105',
        contact_avatar: chewbacca_avatar,
        last_message_created_at: new Date('2026-10-30T12:20:00'),
        last_message_content: 'Gracias por avisar',
        last_message_status: 'SEEN',
        messages: [
            {
                message_id: 1,
                message_content: 'Se canceló la reunión',
                message_status: 'SEEN',
                message_created_at: new Date('2026-10-30T12:10:00'),
                send_by_me: false
            },
            {
                message_id: 2,
                message_content: 'Gracias por avisar',
                message_status: 'SEEN',
                message_created_at: new Date('2026-10-30T12:20:00'),
                send_by_me: true
            },
        ]
    },
    {
        contact_id: 6,
        contact_name: 'Han',
        contact_phone: '1155550106',
        contact_avatar: han_avatar,
        last_message_created_at: new Date('2026-10-29T22:10:00'),
        last_message_content: 'Nos vemos en la cantina',
        last_message_status: 'SEEN',
        messages: [
            {
                message_id: 1,
                message_content: '¿Nos vemos mañana?',
                message_status: 'SEEN',
                message_created_at: new Date('2026-10-29T21:55:00'),
                send_by_me: true
            },
            {
                message_id: 2,
                message_content: 'Nos vemos en la cantina',
                message_status: 'SEEN',
                message_created_at: new Date('2026-10-29T22:10:00'),
                send_by_me: false
            },
        ]
    },
    {
        contact_id: 7,
        contact_name: 'Ahsoka',
        contact_phone: '1155550107',
        contact_avatar: ahsoka_avatar,
        last_message_created_at: new Date('2026-10-28T16:30:00'),
        last_message_content: '¿Revisaste el deploy?',
        last_message_status: 'UNSEEN',
        messages: [
            {
                message_id: 1,
                message_content: 'Subí la versión nueva a Vercel',
                message_status: 'SEEN',
                message_created_at: new Date('2026-10-28T16:20:00'),
                send_by_me: true
            },
            {
                message_id: 2,
                message_content: '¿Revisaste el deploy?',
                message_status: 'UNSEEN',
                message_created_at: new Date('2026-10-28T16:30:00'),
                send_by_me: false
            },
        ]
    },
]

export default contacts_data
