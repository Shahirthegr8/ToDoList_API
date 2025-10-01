import express from "express"
import bodyParser from "body-parser"
import auth from "basic-auth"

const app = express()
const todos = []
const users = []

app.use(bodyParser.urlencoded({ extended: true }));


app.post("/register", (req, res)=>{
    const name = req.body.username
    const pass = req.body.password

    if(name && pass){
        if(users.findIndex((element)=> element.username === name) !== -1){
            res.status(400).json({error: "user already exists"})
        }
        else{
            const out = ({
                username: name,
                password: pass,
                list: [],
                length: 0
            })
            users.push(out)
            res.json(out)
        }
    }
    else{
        res.status(400).json({error: "missing username or password"})
    }

    console.log(users)
})

app.use((req, res, next)=>{
    const authentication = auth(req)

    if(!authentication || !authentication.name || !authentication.pass){
        return res.status(401).json({error: "Invalid authantication"})
    }
    
    const userIndex = users.findIndex((element)=> element.username === authentication.name)

    if(userIndex == -1){
        return res.status(400).json({error: "user not found"})
    }

    if(users[userIndex].password !== authentication.pass){
        return res.status(401).json({error: "incorrect password"})
    }

    req.userIndex = userIndex
    next();
})



app.post("/post", (req, res)=>{

    const userIndex = req.userIndex;
    const add = {
        id: ++users[userIndex].length,
        text: req.body.text,
        completed: false,
    }
    users[userIndex].list.push(add)

    res.json(users[userIndex].list)
})

app.listen(3000, ()=>{
    console.log("Listening on port 3000")
})