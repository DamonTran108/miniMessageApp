const {Router} = require('express');

const newMessageRoute = Router();

newMessageRoute.get("/new", (req, res) =>{
    res.render("form");

});



module.exports =  newMessageRoute;