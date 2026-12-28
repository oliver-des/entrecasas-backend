import express from 'express'
import 'dotenv/config'

const app = express()
const port = process.env.PORT || 3000


app.listen(port, ()=>{console.log('Servidor a la escucha del puerto 3000')})

