
const express = require('express');
const indexRoute = require('./routes/indexRoute.js');
const newMessageRoute = require('./routes/newMessageRoute.js')
const app = express();
const path = require("node:path");
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));


require('dotenv').config()

const PORT = process.env.PORT;




app.use(indexRoute);
app.use(newMessageRoute);

app.listen(PORT , () => {
    console.log(`Example app listening on port ${PORT}`)
    
})