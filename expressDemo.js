

const express = require("express")

const app = express()

const port = 5000

app.get('/apple',(req,res)=>{
    res.send("Apple in red")
})

app.listen(port, () =>{
  console.log("server started successfully")
})