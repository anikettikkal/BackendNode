require('dotenv').config()

const express = require('express');
const app = express();
//const PORT = 4000;

// creating a object that we want to send using api as a json data
const user = {
    name : "Aniket Ramesh Tikkal",
    age : "25",
    qualification : "MSC Comp Science",
    course:"PGCPAC"
}


app.get('/',(req,res)=>{
    res.send("Hello Aniket")
})

app.get('/login',(req , res)=>{
    res.send('<h1>Hi This is a Login Page</h1>');
})

app.get('/contact',(req,res)=>{
    res.send('<h1>This is a contact Page</h1>');
})

app.get('/about', (req, res)=>{
    res.json(user);
})


app.listen(process.env.PORT , ()=>{
    console.log(`Server Run on ${process.env.PORT}`);
})