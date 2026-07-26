    import express from 'express'
    import mongoose, { Schema } from 'mongoose'
    import cors from 'cors'
    const app = express()
    app.use(cors())
    app.use(express.json())


    //connected to mongoDB
    const connectDB = async()=>{
        try{
            const connection = await mongoose.connect("mongodb://localhost:27017/NEWCRUD")
            console.log("Connect successfully")
        }catch(error){
            console.log("Error found while connected to database Error is : ",error.message)
        }
    }
    connectDB()

    //create schema
    const userSchema = new mongoose.Schema({
        name:{
            type:String,
            required:[true,"Name field is required"],
            min:[3,"Name length at least 3 character"],
            trim:true,
        },
        email:{
            type:String,
            required:[true,"Email field is required"],
            unique:true,
            lowercase:true,
            match:[/^\S+@\S+\.\S+$/,'Please enter a valid Email']
        },
        age:{
            type:Number,
            required:[true,"Age is required"],
            min:[18,"Age must be greater than 18"],
            max:[100,"Age is not more than 100"],
        }
    },
        {
            timestamps:true,
        }
    );

    const User = mongoose.model('VotingUser',userSchema)


    //Crud Routes

    app.post('/api/users',async(req,res)=>{
        try{
            const newUser = Array.isArray(req.body)?req.body:[req.body];
            const savedUser = await User.insertMany(newUser)
            res.status(201).json({
                success:true,
                message:"User Created Successfully",
                data:savedUser
            })
        }catch(error){
            res.status(400).json({
                success:false,
                message:error.message
            })
        }
    })

    app.get('/api/users',async(req,res)=>{
        try {
            const users = await User.find();
            res.status(200).json({
                success:true,
                count:users.length,
                data:users,
            })
        } catch (error) {
            res.status(500).json({
                success:false,
                message:error.message
            })
        }
    })

    app.get('/api/users/:id',async(req,res)=>{
        try{
            const user = await User.findById(req.params.id);

            if(!user){
                return res.status(404).json({
                    success:false,
                    message:"User not found"
                })
            }
            res.status(200).json({
                success:true,
                message:"User founded",
                data:user

            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:error.message
            })
        }
    })

    app.put('/api/users/:id',async(req,res)=>{
        try{
            const updatedUser = await User.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new:true,
                    runValidators:true
                }
            )
            if(!updatedUser){
                return res.status(404).json({
                    success:false,
                    message:"User not found"
                })
            }
            res.status(200).json({
                success:true,
                data:updatedUser,
            })
        }catch(error){
            res.status(400).json({
                success:false,
                message:error.message
            })
        }
    })

    app.delete('/api/users/:id',async(req,res)=>{
        try{
            const deleteUser = await User.findByIdAndDelete(req.params.id);
            if(!deleteUser){
                return res.status(404).json({
                    success:false,
                    message:"User not found"
                })
            }
            res.status(200).json({
                success:true,
                message:"User Delete Successfully"
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:error.message
            })
        }
    })

    const port = 3000 || 5000
    app.listen(port,()=>{
        console.log(`Server is running on http://localhost:${port}`);
    })