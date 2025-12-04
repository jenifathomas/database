// server.js

const express = require('express');
const mongoose = require('mongoose');

// Import the Post Model we created
const Post = require('./PostModel');

// --- Configuration ---
const app = express();
const PORT = 3000;
// REPLACE with your actual MongoDB connection string!
const MONGODB_URI = 'mongodb://localhost:27017/my_rest_db'; // Example local URI

// Middleware to parse JSON request bodies
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to server!");
})

// --- MongoDB Connection ---
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('✅ Connected successfully to MongoDB');
        // Start the server ONLY after a successful database connection
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ MongoDB connection error:', err);
    });


// --- REST API Routes ---

// i) GET route '/getPosts': Display all available posts
app.get('/getPosts', async (req, res) => {
    try {
        // Use the find() command to retrieve all documents
        const posts = await Post.find({});
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching posts', error: error.message });
    }
});


// ii) POST route '/addPosts': Add a new post
app.post('/addPosts', async (req, res) => {
    try {
        // Data for the new post comes from the request body
        const { title, content } = req.body;

        // Check for required fields
        if (!title || !content) {
            return res.status(400).json({ message: 'Missing required fields: title and content are needed.' });
        }

        // Create a new Post instance
        const newPost = new Post({
            title: title,
            content: content
        });

        // Use the save() command to add the post to MongoDB
        const savedPost = await newPost.save();

        // Respond with the newly created post
        res.status(201).json({ 
            message: 'Post created successfully', 
            post: savedPost 
        });

    } catch (error) {
        res.status(500).json({ message: 'Error adding post', error: error.message });
    }
});


// iii) DELETE route '/delPosts/:id': Delete a post by ID
// The ID is passed as a URL parameter
app.delete('/delPosts/:id', async (req, res) => {
    try {
        const postId = req.params.id;

        // Use the findByIdAndDelete() command
        const deletedPost = await Post.findByIdAndDelete(postId);

        if (!deletedPost) {
            return res.status(404).json({ message: `Post with ID ${postId} not found.` });
        }

        res.status(200).json({ 
            message: 'Post deleted successfully', 
            post: deletedPost 
        });

    } catch (error) {
        // Mongoose may throw an error if the ID format is invalid
        res.status(500).json({ message: 'Error deleting post', error: error.message });
    }
});


// iv) PATCH route '/post/:id': Update a particular post by ID
app.patch('/updatepost/:id', async (req, res) => {
    try {
        const postId = req.params.id;
        // Data to update comes from the request body
        const updates = req.body; 

        // Options:
        // { new: true } returns the updated document
        // { runValidators: true } ensures updates comply with the schema
        const updatedPost = await Post.findByIdAndUpdate(
            postId, 
            updates, 
            { new: true, runValidators: true }
        );

        if (!updatedPost) {
            return res.status(404).json({ message: `Post with ID ${postId} not found.` });
        }

        res.status(200).json({ 
            message: 'Post updated successfully', 
            post: updatedPost 
        });

    } catch (error) {
        res.status(500).json({ message: 'Error updating post', error: error.message });
    }
});