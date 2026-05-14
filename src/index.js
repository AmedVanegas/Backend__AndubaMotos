const express = require("express")  //importacion

const app = express()           //creacion instancia (no entinedo que es na instacion parece una funcion)

const port = 3000       // incializacion del puerto

//endPoints

app.get("/", function(request, response){

  response.send('<h1 style="color: #990000;text-align:center">HOLA</h1>')

})

// ip 122.0.0.1 local host

app.listen(port, function (){
  console.log(`si sirve http://localhost:${port}`)
})