import express from "express"
import bodyParser from "body-parser"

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
                password: pass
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

app.listen(3000, ()=>{
    console.log("Listening on port 3000")
})