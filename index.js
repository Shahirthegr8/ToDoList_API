import express from "express"
import bodyParser from "body-parser"
import auth from "basic-auth"

const app = express()
const todos = []
const users = []

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/health", (req, res)=>{
    return res.status(200).json({
        success: true,
        message: "tbd"
    })
})

app.post("/register", (req, res)=>{
    const name = req.body.username
    const pass = req.body.password

    if(name && pass){
        if(users.findIndex((element)=> element.username === name) !== -1){
            return res.status(400).json({
            success: false,
            message: "user already exists"
        })
        }
        else{
            const out = ({
                username: name,
                password: pass,
                list: [],
                len: 0
            })
            users.push(out)

            return res.status(201).json({
            success: true,
            message: "registered successfully"
            })
        }
    }
    else{
        return res.status(400).json({
            success: false,
            message: "missing username or password"
        })
    }

    
})

app.use((req, res, next)=>{
    const authentication = auth(req)

    if(!authentication || !authentication.name || !authentication.pass){
        return res.status(401).json({
            success: false,
            message: "missing username or password"
        })
    }
    
    const userIndex = users.findIndex((element)=> element.username === authentication.name)

    if(userIndex == -1){
        return res.status(404).json({
            success: false,
            message: "user not found"
        })
    }

    if(users[userIndex].password !== authentication.pass){
        return res.status(401).json({
            success: false,
            message: "incorrect password"
        })
    }

    req.userIndex = userIndex
    next();
})

app.get("/todos", (req, res)=>{
    const userIndex = req.userIndex;

    res.json({
        success: true,
        message: "todos retrieved successfully",
        data: users[userIndex].list
    })
})

app.post("/todos", (req, res)=>{

    const userIndex = req.userIndex;

    if(!req.body.text){
        return res.status(400).json({
            success: false,
            message: "missing 'text:' "
        })
    }

    const add = {
        id: ++users[userIndex].len,
        text: req.body.text,
        completed: false,
    }
    users[userIndex].list.push(add)

    res.status(201).json({
        success: true,
        message: "todo added successfully",
        data: users[userIndex].list
    })
})

app.delete("/todos/:id", (req, res)=>{
    const userIndex = req.userIndex;
    const id = req.params.id;

    const index = users[userIndex].list.findIndex((element)=> element.id == id)

    if(index === -1){
        return res.status(404).json({
            success: false,
            message: "id not found"
        })
    }

    users[userIndex].list.splice(index, 1)
    res.json({
        success: true,
        message: "todo deleted successfully",
        data: users[userIndex].list
    })
})

app.patch("/todos/:id/", (req, res)=>{
    const userIndex = req.userIndex;
    const id = req.params.id;

    const index = users[userIndex].list.findIndex((element)=> element.id == id)

    if(!req.body.text){
        return res.status(400).json({
            success: false,
            message: "missing 'text:' "
        })
    }

    if(index === -1){
        return res.status(404).json({
            success: false,
            message: "id not found"
        })
    }

    users[userIndex].list[index].text = req.body.text;
    
    res.json({
        success: true,
        message: "todo updated",
        data: users[userIndex].list
    })
})

app.patch("/todos/:id/complete", (req, res)=>{
    const userIndex = req.userIndex;
    const id = req.params.id;

    const index = users[userIndex].list.findIndex((element)=> element.id == id)

    if(index === -1){
        return res.status(404).json({
            success: false,
            message: "id not found"
        })
    }

    users[userIndex].list[index].completed = true
    res.json({
        success: true,
        message: "todo updated",
        data: users[userIndex].list
    })
})

app.patch("/todos/:id/incomplete", (req, res)=>{
    const userIndex = req.userIndex;
    const id = req.params.id;

    const index = users[userIndex].list.findIndex((element)=> element.id == id)

    if(index === -1){
        return res.status(404).json({
            success: false,
            message: "id not found"
        })
    }

    users[userIndex].list[index].completed = false
    res.json({
        success: true,
        message: "todo updated",
        data: users[userIndex].list
    })
})



app.listen(3000, ()=>{
    console.log("Listening on port 3000")
})