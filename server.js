import express from 'express'

const app = express()

app.get('/', (req, res) => res.send('Halo dari toko v2!'))
app.get('/api/health', (req, res) => res.json({ ok: true, node: process.version }))

app.listen(process.env.PORT || 3000)