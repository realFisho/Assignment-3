const http=require("node:http");
const fs=require("node:fs");
const path=require("node:path");
let port=3001
let id=1;
const usersFile=path.join(__dirname,"users.json");

const httpServer=http.createServer((req,res)=>{
    const{url,method}=req;
    console.log({url,method});   
    if(method==="POST"&&url==="/createUser")
    {
        let data='';
       req.on("data",(chunk)=>{
       data+=chunk
        })
       req.on("end",()=>{
        
        const{name,age,email}=JSON.parse(data)
        let users=JSON.parse(fs.readFileSync(usersFile,"utf-8"));
        if(users.find(u=>u.email===email)){
            res.writeHead(409,{'content-type':'application/json'})
            res.write(JSON.stringify({message:"Email already exists",data}))
            res.end();
        }else{
            if(users.length>0){id=users.length+1;};
            const newUser={id:id,name,age,email};
            users.push(newUser);
            id++;
            fs.writeFileSync(usersFile,JSON.stringify(users));
            res.writeHead(201,{'content-type':'application/json'});
            res.write(JSON.stringify({message:"New user created",user:newUser}))
            res.end();
        }
        
       })
    }
    if(method==="PATCH")
    {
        const urls=url.split("/");
        if(urls[1]==="user")
        {
          const id=urls[2];
          let data="";
          req.on("data",(chunk)=>{
          data+=chunk
         })
         req.on("end",()=>{
            const updates=JSON.parse(data);
            let users=JSON.parse(fs.readFileSync(usersFile,"utf-8"));
            const user=users.find(u=>u.id==id);
            if(!user){
             res.writeHead(409,{'content-type':'application/json'})
             res.write(JSON.stringify({message:"User not found"}))
             res.end();
            }
            else{
                if(updates.name)user.name=updates.name;
                if(updates.email)user.email=updates.email;
                if(updates.age)user.age=updates.age;
                fs.writeFileSync(usersFile,JSON.stringify(users));
                fs.writeFileSync(usersFile,JSON.stringify(users));
               res.writeHead(201,{'content-type':'application/json'});
               res.write(JSON.stringify({message:"User updated",user:user}))
               res.end();
            }
         })
        
        }
    }
    if(method==="DELETE")
    {
        const urls=url.split("/");
        if(urls[1]==="user")
        {
          const id=urls[2];
          let data="";
          req.on("data",(chunk)=>{
          data+=chunk
         })

         req.on("end",()=>{
            let users=JSON.parse(fs.readFileSync(usersFile,"utf-8"));
            const user=users.find(u=>u.id==id);
            if(!user){
             res.writeHead(409,{'content-type':'application/json'})
             res.write(JSON.stringify({message:"User not found"}))
             res.end();
            }else{
                users.pop(user);
                fs.writeFileSync(usersFile,JSON.stringify(users));
                res.writeHead(201,{'content-type':'application/json'});
               res.write(JSON.stringify({message:"User deleted"}))
                res.end()
            }})
        }
    }
    if(method==="GET")
    {
        if(url==="/user")
        {
           let data="";
          req.on("data",(chunk)=>{
          data+=chunk
         })
         req.on("end",()=>{
          let users=JSON.parse(fs.readFileSync(usersFile,"utf-8"));
            res.writeHead(201,{'content-type':'application/json'});
               res.write(JSON.stringify({users}))
                res.end()
         })
        }
        else 
        {
            const urls=url.split("/");
            if(urls.length>2)
            {
                const id= urls[2];
                let data="";
             req.on("data",(chunk)=>{
             data+=chunk
              })
              let users=JSON.parse(fs.readFileSync(usersFile,"utf-8"));
               const user=users.find(u=>u.id==id);
                if(!user){
             res.writeHead(409,{'content-type':'application/json'})
             res.write(JSON.stringify({message:"User not found"}))
             res.end();
            }else{
               
                res.writeHead(201,{'content-type':'application/json'});
               res.write(JSON.stringify({user}))
                res.end()
            }

            }
        }
       
    }
    
})
function listen(){
    return httpServer.listen(port,'127.0.0.1',()=>{
        console.log("Server is running!");
        
    })

}
listen();