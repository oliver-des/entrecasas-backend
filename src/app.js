import express from 'express'
import 'dotenv/config'

const app = express()
const port = process.env.PORT || 3000

app.use(express.json()); //permite recibir JSON (body de Postman)

app.listen(port, ()=>{console.log(`Servidor a la escucha del puerto ${port}`)})

