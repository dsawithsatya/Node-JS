var x=require("express")
var y=x()
y.listen(4500,()=>{
    console.log("Server started successfully")
})
y.get("/:note",(req,res)=>{
    res.send(`We can only one send method for a request : ${req.params.note}`)
})
y.get("/",(req,res)=>{
    res.send("This is get method to give response")
})
y.post("/home",(req,res)=>{
    res.send("This is post method to post the data ")
})

y.put("/home",(req,res)=>{
    res.send("This is put method to modify the exist data ")
})

y.delete("/home",(req,res)=>{
    res.send("This is delete method to delete the exist data ")
})