const express = require("express")

const router = express.Router()

router.get(`/`, function(req , res){

    res.json({
        msg: "obtiene todos los usuarios"
    })

})

router.post(`/`, function(req , res){

    res.status(201).json({
        msg: "crear nuevo usuario"
    })

})
router.put(`/`, function(req , res){

    res.json({
        msg: "actualizas"
    })

})
router.patch(`/`, function(req , res){

    res.json({
        msg: "actualiza parcial"
    })

})
router.delete(`/`, function(req , res){

    res.json({
        msg: "borra"
    })

})

module.exports = router


