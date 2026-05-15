const express = require("express")

const router = express.Router()


router.get("/productos", function(req, res){

    res.json({
        msg: "muchos productos"

    })



})

module.exports = router