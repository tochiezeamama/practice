const postModel = require ("../model/post.model")



const createPost = async(req,res) =>{
    const id = req.user
    const post = req.body
    try {
        const newPost = new postModel({...post, creatorId:id})
        await newPost.save()
        res.json({message: "post created successfully"})
    } catch (error) {
        console.log(error)
        res.send("something went wrong")
    }
}

const getAllPosts = async (req,res) => {
    try {
        const allPost = await postModel
        .find()
        .populate({path: "creatorId", select: "name email -_id"})
        res.json(allPost)
    } catch (error) {
        res.send("something went wrong")
    }
}

const getOnePost = async(req,res) => {
    const {id} = req.params
    try {
        const onePost = await postModel.findById(id)
        res.json(onePost)
    } catch (error) {
        res.send("something went wrong")
    }
}

const deletePost = async (req,res) => {
    const {id} = req.params
    const user = req.user
    try {
        // find post
        const post = await postModel.findById(id)
        if(!post){
           return res.json({message:"post does not exist!"})
        }
        // if creatorId === creatorId
        if(post.creatorId.toString() !== user){
           return res.json({messae: "you are not allowed"})
        } 
        await postModel.findByIdAndDelete(id)
        res.send("deleted successfully")
    } catch (error) {
        res.send("something went wrong")
    }
}

const updatePost = async (req,res) => {
    const {id} = req.params
    const user = req.user
    const {id:postId, ...others} = req.body
    try {
        const post = await postModel.findById(id)
        if(!post){
            return res.json({message: "post does not exist"})
        }
        if(post.creatorId.toString() !== user){
            return res.json({message:"you are not allowed"})
        }
        await postModel.findByIdAndUpdate(id,{...others},{new:true})
        res.send("updated successfully")
    } catch (error) {
       res.send("something went wrong")
    }
}


module.exports ={ createPost, getAllPosts, getOnePost, deletePost,updatePost}