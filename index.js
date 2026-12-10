const express = require('express');

const app = express();

const PORT = 4000;

app.get('/',(req,res)=>{
    res.send("Hello Aniket")
})

app.listen(PORT , ()=>{
    console.log(`Server Run on ${PORT}`);
})