import express from "express";
import path , {dirname} from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";

const app = express();
const PORT = process.env.PORT || 3000;


// Get the file path from the URL of the current module
const __filename = fileURLToPath(import.meta.url);

// directory name from the file path
const __dirname = dirname(__filename);

// Middleware
app.use(express.json())

// HTML file from the public directory
app.use(express.static(path.join(__dirname, '../public')))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public','index.html'))
})

// Routes for auth 
app.use('/auth',authRoutes)

// Routes for to do 
app.use('/todos', authMiddleware ,todoRoutes)

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
})