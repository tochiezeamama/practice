const jwt = require("jsonwebtoken")

const authorization = (req,res,next) => {
    // get token from cookies
    const {token} = req.cookies
    if(!token){
        return res.status(401).json({message:"you are not allowed to use this route"})
    }
    // verify jwt 
    jwt.verify(token,process.env.JWT_SECRET, (err,payload) => {
        if(err){
            return res.status(401).json({message:"wrong jwt"})
       }
        req.user = payload.id
        next()
    })
}

module.exports = authorization