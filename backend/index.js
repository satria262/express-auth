import express from 'express'
const app = express()
import cors from 'cors'
import web from './Routes/web.js'

app.use(cors())
app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json())
app.use("/", web)

app.listen(3000, () => {
    console.log('http://localhost:3000')
})