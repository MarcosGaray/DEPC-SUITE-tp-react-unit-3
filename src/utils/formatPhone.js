export function getFormatPhone(phone) {
    if (phone.length === 10) {
        return phone.slice(0, 2) + ' ' + phone.slice(2, 6) + '-' + phone.slice(6)
    }

    return phone
}
