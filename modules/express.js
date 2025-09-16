const express = require('express')
const UserModel = require('../src/models/user.model')

const app = express()

app.set('view engine', 'ejs')
app.set('views', 'src/views')

app.use(express.json())

app.use((req,res,next)=>{
    console.log(`Request Type: ${req.method}`);
    console.log(`Content Type: ${req.headers["content-type"]}`)
    console.log(`Date: ${new Date()}`)
    next()
})

app.get('/views/users',async(req,res)=>{
    const users = await UserModel.find({})

    res.render('index',{users: users});
})

app.get('/home',(req,res)=>{
    res.contentType('text/html')
    res.status(200).send("<h1>Hello world</h1>")
})

app.get('/users', async (req,res)=>{
     try {
        const users = await UserModel.find({})
        res.status(200).json(users)
     } catch (error) {
        return res.status(500).send(error.message)
     }
})

app.get('/users/:id',async(req,res)=>{
   try {
    const id = req.params.id;
     const user = await UserModel.findById(id)
     res.status(200).json(user)
   } catch (error) {
        return res.status(400).send(error.message)
   }
})

app.post('/users', async (req,res)=>{
   try{
     const user = await UserModel.create(req.body)
      res.status(201).json(user)
   }
   catch(e){
    res.status(400).send({message:"Usuário não criado"})
   }
})

app.patch('/users/:id', async(req,res)=>{
    try {
        const id = req.params.id
        const user = await UserModel.findByIdAndUpdate(id, req.body, {new:true})
        res.status(200).json(user)
    } catch (error) {
        res.status(400).send({message:error.message})
    }
})

app.delete('/users/:id', async(req,res)=>{
    try {
        const id = req.params.id
        const user = await UserModel.findByIdAndDelete(id)
        res.status(200).json(user)
    } catch (error) {
        res.status(400).send({message:error.message})
    }
})

const port = 8080;

app.listen(port, () => console.log(`Rodando com a porta ${port}!`))