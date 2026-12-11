import { Router } from 'express'
import {
    getEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent
} from '../controllers/eventsController.js'

const router = Router()

router.get('/', getEvents)
router.get('/:id', getEventById)
router.post('/', createEvent)
router.put('/:id', updateEvent)
router.delete('/:id', deleteEvent)

export default router

import { Router } from 'express'
import {
    getTickets,
    getTicketById,
    createTicket,
    updateTicket,
    deleteTicket
} from '../controllers/ticketsController.js'

const router = Router()

router.get('/', getTickets)
router.get('/:id', getTicketById)
router.post('/', createTicket)
router.put('/:id', updateTicket)
router.delete('/:id', deleteTicket)

export default router