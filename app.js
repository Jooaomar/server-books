const express = require('express')
const routerBook = require('./routes/book')

const app = express()
app.use(express.json())

app.use('/', routerBook)

const port = 5000

app.listen(port, () => {
    console.log(`Escutando a porta: ${port}`)
})