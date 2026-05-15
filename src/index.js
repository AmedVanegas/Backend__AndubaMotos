const express = require("express")  //importacion


const app = express()           //creacion instancia (no entinedo que es na instacion parece una funcion)

const port = 3000       // incializacion del puerto

//endPoints

app.get("/health", function(request, response){

  response.json({
    msg: "ecommerce"
  })

})


//rutas generales

app.use(`/users`, require(`./routes/user.routes.js`))

app.use("/store", require(`./routes/productos.routes.js`))
// ip 122.0.0.1 local host

app.listen(port, function (){
  console.log(`si sirve http://localhost:${port}`)
})