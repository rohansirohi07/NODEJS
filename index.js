const express=require("express");
const fs=require('fs');
const users=require("./MOCK_DATA.json")
const app=express();
const PORT=8000;
app.use(express.urlencoded({extended:false}));
app.get("/users",(req,res)=>{
    const html=`
    <ul>
    ${users.map((users)=>`<li>${users.first_name}</li>`).join("")}
    </ul>
    `;
    res.send(html)
})
app.get("/api/users",(req,res)=>{
    return res.json(users)
})
app
.route("/api/users/:id")
.get((req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);
    return res.json(user);
})
.patch((req,res)=>{
    return res.json({status:"pending"});
})
.delete((req,res)=>{
    return res.json({status:"panding"});
})
app.post("/api/users",(req,res)=>{
    const body=req.body;
    console.log("body",body)
    users.push({ ...body,id:users.length+1});
    fs.writeFile("./NODEJS/MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
      
    return res.json({status:"success",id:users.length});
    });
});

app.listen(PORT,()=>console.log(`server is running on port ${PORT}`));

