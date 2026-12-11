const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());



let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        minlength: [3, "Atleast 3 char needed in name"]
    },
    age: {
        type: Number,
        required: [true, "Age is required"]

    },
    email: {
        type: String,
        unique: true,
        required: [true, "Please enter email"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        
    },
    height: {
        type: Number,
        required: [true, "Enter your height"],
    },
    weight: {
        type: Number,
        required: [true, "Enter your weight"],
    },
    roles: {
        type: String,
        required: [true, "Role Field is mandatory"],
        enum: ["user", "admin"]
    }
}, { timestamps: true });

let userModel = mongoose.model("Users", userSchema);


app.get("/", (req, res) => {
    res.json({ status: "ok" });
});

app.post("/register", async (req, res) => {
    try {
        const user = await userModel.create(req.body);
        res.status(201).json({ message: "User registered", user });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ message: "Email already registered" });
        }
        res.status(400).json({
            message: "Unable to register user",
            error: err.message
        });
    }
});

app.get("/users", async (req, res) => {
    try {
        const users = await userModel.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({
            message: "Unable to retrieve users",
            error: err.message
        });
    }
});

module.exports = app;


async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Atlas database connected");

        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (err) {
        console.error("Failed to connect to Atlas database:", err.message);
        process.exit(1);
    }
}

startServer();
