export function getInitials(name) {
    const name_parts = name.trim().split(' ')

    if (name_parts.length === 1) return name_parts[0].slice(0, 2).toUpperCase()

    return (name_parts[0].charAt(0) + name_parts[1].charAt(0)).toUpperCase()
}
