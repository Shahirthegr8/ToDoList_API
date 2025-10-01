import express, { response } from "express"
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
                list: []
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
    console.log(authentication.pass)
    next();
})

app.get("/test", (req, res)=>{
    res.json({test: "good"})
})

app.listen(3000, ()=>{
    console.log("Listening on port 3000")
})