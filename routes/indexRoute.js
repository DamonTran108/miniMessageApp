const {Router} = require('express');

const links = [
  { href: "/", text: "Home" },
  { href: "/new", text: "new" },
];

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


const indexRoute = Router();

indexRoute.get("/", (req, res) =>{
    res.render("messageBoard", {title : "mini MessageBoard" , messages : messages, links : links});
})


indexRoute.get("/message/:messageID", (req, res) =>{
    const index = parseInt(req.params.messageID, 10);
   const data = messages[index];

   console.log(data);
 

  res.render("message", {user : data.user, message : data.message, added : data.added});
    
})


indexRoute.post("/new", (req, res) =>{
   const author = req.body.authorName;
   const message = req.body.messageText;

   console.log(JSON.stringify(author));
   console.log(JSON.stringify(message));

   messages.push({text:message, user : author, added : new Date()});

   res.redirect("/");

});






module.exports = indexRoute;