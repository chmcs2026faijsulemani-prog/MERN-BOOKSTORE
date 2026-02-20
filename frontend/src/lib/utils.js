export function formatData(date) {
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        yaer: 'numeric',
    })
}