import { readFileSync } from 'node:fs'

const raw = readFileSync(new URL('../db.json', import.meta.url), 'utf-8')
const db = JSON.parse(raw)

export const findById = (list, id) =>
    list.find(item => String(item.id) === String(id))


export const nextId = (list) =>
    list.length ? Math.max(...list.map(item => Number(item.id))) + 1 : 1

export default db