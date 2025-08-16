const express = require("express")
const {createUser,getAllUsers,deleteUser,updateUsers,getOneUser,loginUser} = require("../controllers/user")

const routes = express.Router()

routes.post('/user',createUser )
routes.get('/user', getAllUsers)
routes.delete('/user', deleteUser )
routes.put('/user', updateUsers)
routes.get('/user/:id', getOneUser)
routes.post('/user/login',loginUser)

module.exports = routes

