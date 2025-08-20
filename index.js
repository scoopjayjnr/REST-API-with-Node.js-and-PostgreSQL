const express = require('express')
const database = require('./services/database')

const app = express()

app.use(express.json())

app.use(require('./routes/categoryRoute'))
app.use(require('./routes/productRoute'))

app.listen(3000, () =>  console.log('Server Started on port 3000'));