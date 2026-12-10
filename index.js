require('dotenv').config()

const express = require('express');
const app = express();
//const PORT = 4000;


app.get('/',(req,res)=>{
    res.send("Hello Aniket")
})

app.get('/login',(req , res)=>{
    res.send('<h1>Hi This is a Login Page</h1>');
})

app.listen(process.env.PORT , ()=>{
    console.log(`Server Run on ${process.env.PORT}`);
})