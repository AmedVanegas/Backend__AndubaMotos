const express = require("express")  //importacion

const app = express()           //creacion instancia (no entinedo que es na instacion parece una funcion)

const port = 3000                // incializacion del puerto

app.listen(port, function (){
  console.log(`no sirve http://localhost:${port}`)
})