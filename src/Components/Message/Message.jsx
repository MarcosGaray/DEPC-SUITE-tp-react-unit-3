import { getFormatTime } from '../../utils/formatDate'

//style
import './Message.css'

export default function Message({
    message
}) {
    const is_sent_by_me = message.send_by_me

    return (
        <li className={is_sent_by_me ? 'message message--out' : 'message message--in'}>
            <p className="message__text">{message.message_content}</p>
            <div className="message__meta">
                <span className="message__time">{getFormatTime(message.message_created_at)}</span>
                {is_sent_by_me && (
                    <span className="message__status">{message.message_status === 'SEEN' ? 'Visto' : 'Enviado'}</span>
                )}
            </div>
        </li>
    )
}
