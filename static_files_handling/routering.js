var x=require("express")
var y=x()
y.listen(4010,()=>{
    console.log("Successfully started the server")
})
y.use(x.static(__dirname+"/static"))