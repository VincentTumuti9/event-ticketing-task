const seatsTaken = (eventId, ignoreTicketId) =>
    db.tickets
        .filter(t =>
            String(t.eventId) === String(eventId) &&
            t.status === 'booked' &&
            String(t.id) !== String(ignoreTicketId))
        .reduce((total, t) => total + t.quantity, 0)



const checkCapacity = (eventId, quantity, status, ignoreTicketId) => {
    if (status !== 'booked') return null
    const event = findById(db.events, eventId)
    const seatsLeft = event.capacity - seatsTaken(eventId, ignoreTicketId)
    if (quantity > seatsLeft) return `Only ${seatsLeft} seat(s) left for this event`
    return null
}