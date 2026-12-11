import db, { findById, nextId } from '../data/db.js'

const validateTicket = (body) => {
    const { userId, eventId, quantity, status } = body

    if (userId === undefined || eventId === undefined || quantity === undefined || !status) {
        return 'userId, eventId, quantity and status are required'
    }
    if (typeof quantity !== 'number' || quantity < 1) {
        return 'quantity must be a number of at least 1'
    }
    if (status !== 'booked' && status !== 'cancelled') {
        return 'status must be "booked" or "cancelled"'
    }

    
    if (!findById(db.users, userId)) return 'userId does not exist'
    if (!findById(db.events, eventId)) return 'eventId does not exist'

    return null
}



export const getTickets = (req, res) => {
    res.status(200).json(db.tickets)
}



export const getTicketById = (req, res) => {
    const ticket = findById(db.tickets, req.params.id)
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' })
    res.status(200).json(ticket)
}




export const createTicket = (req, res) => {
    
    const data = { ...req.body, status: req.body.status || 'booked' }

    const error = validateTicket(data)
    if (error) return res.status(400).json({ message: error })

    const { userId, eventId, quantity, status } = data
    const newTicket = { id: nextId(db.tickets), userId, eventId, quantity, status }
    db.tickets.push(newTicket)
    res.status(201).json(newTicket)
}

export const updateTicket = (req, res) => {
    const ticket = findById(db.tickets, req.params.id)
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' })

    const error = validateTicket(req.body)
    if (error) return res.status(400).json({ message: error })

    const { userId, eventId, quantity, status } = req.body
    ticket.userId = userId
    ticket.eventId = eventId
    ticket.quantity = quantity
    ticket.status = status
    res.status(200).json(ticket)
}

export const deleteTicket = (req, res) => {
    const index = db.tickets.findIndex(t => String(t.id) === String(req.params.id))
    if (index === -1) return res.status(404).json({ message: 'Ticket not found' })

    db.tickets.splice(index, 1)
    res.status(200).json({ message: 'Ticket deleted' })
}