const express=require('express');
const app=express();
const port=3000;
const fs=require('fs');
const status=require('express-status-monitor');
app.use(status());

app.get('/',(req,res)=>{
    const data=fs.readFileSync('sample.txt','utf-8');
    res.send(data);
    res.end()
});


app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});
