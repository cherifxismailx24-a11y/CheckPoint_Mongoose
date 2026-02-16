const express = require('express')
const ConnectDB = require('./Config/ConnectDB')
const contactRouter = require('./Routes/Contact')

const app = express()

const port = 5001

ConnectDB()

app.use(express.json())
app.use('/api/contacts',contactRouter)

app.listen(port, console.log(`Server is running on port ${port}`))