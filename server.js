import express from 'express'
import eventsRoutes from './routes/eventsRoutes.js'

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Event Ticketing API is running')
})

app.use('/api/events', eventsRoutes)

const PORT = 3000
app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`))import express from 'express'
import eventsRoutes from './routes/eventsRoutes.js'
import usersRoutes from './routes/usersRoutes.js'
import ticketsRoutes from './routes/ticketsRoutes.js'

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Event Ticketing API is running')
})

app.use('/api/events', eventsRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/tickets', ticketsRoutes)

const PORT = 3000
app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`))