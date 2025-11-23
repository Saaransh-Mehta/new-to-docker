import express from 'express';
const app = express()
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send("Hellow World")
})

app.get('/about',(req,res)=>{
    res.send("About Page")
})
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})


/**  
 * Required Modules:
 * Node JS - 22.15.1
 * NPM - 11.6.3
 * Express JS : 5.1.0
 * Nodemon : 3.1.11
 * 
 * **/