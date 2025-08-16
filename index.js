const express = require('express')
const userRoute = require("./routes/user.route")
const postRoute = require("./routes/post.route")
const mongoose = require("mongoose")
const cookieParser = require("cookie-parser")
const dotenv = require("dotenv")
dotenv.config()

app  = express()
app.use(express.json())
app.use(cookieParser())

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("connected to the database")
})
.catch(() => {
    console.log("something went wrong")
})

app.use(userRoute)
app.use(postRoute)


const port = 5000
app.listen(port,() => {
    console.log(`app is running on port: ${port}`)
})


