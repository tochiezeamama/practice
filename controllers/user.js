const bcrypt = require("bcryptjs")
const jwt = require ("jsonwebtoken")
const userModel = require("../model/user.model")


// create user
const createUser = async (req,res) => {
    const {password, ...others} = req.body
    // hash password
    const hashpassword = await bcrypt.hash(password, 10)
    // if user exists
    const isUser = await userModel.findOne({email:others.email})
    if(isUser){
        return res.json({message:"user already exists"})
    }
    try {
        const newUser = new userModel({password:hashpassword, ...others})
        await newUser.save()
        res.send("User created successfully") 
    } catch (error) {
       res.send(error) 
    }
}

// getAllUsers
const getAllUsers = async (req,res) => {
   try {
    const users = await userModel.find()
    res.json(users)
   } catch (error) {
     res.send("something went wrong")
   }
}

// deleteUsers

const deleteUser = async(req,res) => {
    const {id} = req.body
    try {
     await userModel.findByIdAndDelete(id)
     res.send("deleted successfully")
    } catch (error) {
        res.send("something went wrong")
    }

}

// updateUsers

const updateUsers = async (req,res) => {
    const {id,name,age,isAdmin} = req.body
    try {
        await userModel.findByIdAndUpdate(id,{name,age,isAdmin},{new:true})
        res.send("updated successfully")
    } catch (error) {
        res.send ('something went wrong')
    }
}

// getOne User

const getOneUser = async(req,res) => {
    const {id} = req.params
    try {
        const user = await userModel.findById(id)
        res.json(user)
    } catch (error) {
        res.send("something went wrong")
    }
}

// loginUser

const loginUser = async (req,res) => {
    const {email,password} = req.body
    try {
        if (!email || !password){
            return res.json({message:"please provide credentials"})
        }
        //check if user exists
         const checkUser = await userModel.findOne({email})
         if(!checkUser){
            return res.json({message: "please register"})
         }
         //compare password
         const isPasswordValid = await bcrypt.compare(password,checkUser.password)
         if(!isPasswordValid){
            return res.json({message:"Invalid password"})
         }
         const token = jwt.sign({id:checkUser.id}, process.env.JWT_SECRET)
         return res.
         cookie("token",token, {httpOnly:true})
         .status(200)
         .json (checkUser)
    } catch (error) {
        res.send("something went wrong")
    }
}
module.exports = {createUser, getAllUsers, deleteUser, updateUsers, getOneUser,loginUser}