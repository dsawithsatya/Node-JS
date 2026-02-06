var x=require('express')
var y=x()
y.listen(4400,()=>{
    console.log("Server activates successfully")
})
// We can use (/path?name=parameter:)
y.get('/',(req,res)=>{
    
    res.send(`My city is ${req.query.city}, and my name is ${req.query.name} using get method with query parameter `)
    
})
// We can use (/:parameters) for giving the path parameters  
y.post("/:place/:name",(req,res)=>{
    
    res.send(`My city is ${req.params.place}, and my name is ${req.query.name} using post method with path parameter`)
})

