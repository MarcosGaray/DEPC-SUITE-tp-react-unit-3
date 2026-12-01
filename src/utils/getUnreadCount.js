export function getUnreadCount(contact) {
    if (!contact.messages) return 0

    return contact.messages.filter((message) => {
        return !message.send_by_me && message.message_status === 'UNSEEN'
    }).length
}
