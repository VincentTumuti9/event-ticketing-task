import db, { findById, nextId } from '../data/db.js'

const validateUser = (body) => {
    const { name, email } = body
    if (!name || !email) return 'name and email are required'
    if (!String(email).includes('@')) return 'email must be a valid email address'
    return null
}



export const getUsers = (req, res) => {
    res.status(200).json(db.users)
}

export const getUserById = (req, res) => {
    const user = findById(db.users, req.params.id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.status(200).json(user)
}



export const createUser = (req, res) => {
    const error = validateUser(req.body)
    if (error) return res.status(400).json({ message: error })

    const { name, email } = req.body
    const newUser = { id: nextId(db.users), name, email }
    db.users.push(newUser)
    res.status(201).json(newUser)
}



export const updateUser = (req, res) => {
    const user = findById(db.users, req.params.id)
    if (!user) return res.status(404).json({ message: 'User not found' })

    const error = validateUser(req.body)
    if (error) return res.status(400).json({ message: error })

    user.name = req.body.name
    user.email = req.body.email
    res.status(200).json(user)
}



export const deleteUser = (req, res) => {
    const index = db.users.findIndex(u => String(u.id) === String(req.params.id))
    if (index === -1) return res.status(404).json({ message: 'User not found' })

    db.users.splice(index, 1)
    res.status(200).json({ message: 'User deleted' })
}