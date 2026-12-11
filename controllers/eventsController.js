import db, { findById, nextId } from '../data/db.js'




const validateEvent = (body) => {
    const { title, venue, date, price, capacity } = body
    if (!title || !venue || !date || price === undefined || capacity === undefined) {
        return 'title, venue, date, price and capacity are required'
    }
    if (typeof price !== 'number' || price < 0) {
        return 'price must be a number that is 0 or more'
    }
    if (typeof capacity !== 'number' || capacity < 1) {
        return 'capacity must be a number of at least 1'
    }
    return null
}



export const getEvents = (req, res) => {
    res.status(200).json(db.events)
}


export const getEventById = (req, res) => {
    const event = findById(db.events, req.params.id)
    if (!event) return res.status(404).json({ message: 'Event not found' })
    res.status(200).json(event)
}



export const createEvent = (req, res) => {
    const error = validateEvent(req.body)
    if (error) return res.status(400).json({ message: error })

    const { title, venue, date, price, capacity } = req.body
    const newEvent = { id: nextId(db.events), title, venue, date, price, capacity }
    db.events.push(newEvent)
    res.status(201).json(newEvent)
}




export const updateEvent = (req, res) => {
    const event = findById(db.events, req.params.id)
    if (!event) return res.status(404).json({ message: 'Event not found' })

    const error = validateEvent(req.body)
    if (error) return res.status(400).json({ message: error })

    const { title, venue, date, price, capacity } = req.body
    event.title = title
    event.venue = venue
    event.date = date
    event.price = price
    event.capacity = capacity
    res.status(200).json(event)
}

export const deleteEvent = (req, res) => {
    const index = db.events.findIndex(e => String(e.id) === String(req.params.id))
    if (index === -1) return res.status(404).json({ message: 'Event not found' })

    db.events.splice(index, 1)
    res.status(200).json({ message: 'Event deleted' })
}