export function getFormatDate(date) {
    return date.toLocaleString('es-ES', { day: 'numeric', month: 'numeric', year: 'numeric',hour: 'numeric', minute: 'numeric' });
}