export function getFormatDate(date) {
    return date.toLocaleString('es-ES', { day: 'numeric', month: 'numeric', year: 'numeric',hour: 'numeric', minute: 'numeric' });
}

export function getFormatTime(date) {
    return date.toLocaleString('es-ES', { hour: 'numeric', minute: 'numeric' });
}

export function getFormatListDate(date) {
    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(today.getDate() - 1)

    if (date.toDateString() === today.toDateString()) return getFormatTime(date)
    if (date.toDateString() === yesterday.toDateString()) return 'Ayer'

    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'numeric' });
}

export function getFormatDay(date) {
    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(today.getDate() - 1)

    if (date.toDateString() === today.toDateString()) return 'Hoy'
    if (date.toDateString() === yesterday.toDateString()) return 'Ayer'

    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}
