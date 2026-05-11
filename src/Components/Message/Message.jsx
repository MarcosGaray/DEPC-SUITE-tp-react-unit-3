import React from 'react'
import { getFormatDate } from '../../utils/formatDate';
export default function Message({
    message
}) {
    return (
        <div>
            <p>{message.message_content}</p>
            <p>{message.message_status}</p>
            <p>{"Date: " + getFormatDate(message.message_created_at)}</p>
        </div>
    )
}
