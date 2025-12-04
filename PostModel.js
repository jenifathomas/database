// PostModel.js

const mongoose = require('mongoose');

// 1. Create the Schema with title and content as String
const PostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true // Making title required for good practice
    },
    content: {
        type: String,
        required: true // Making content required
    },
    // Optional: adding a timestamp for when the post was created
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// 2. Create the Model from the Schema
// The name 'Post' will result in a MongoDB collection named 'posts'
const Post = mongoose.model('Post', PostSchema);

// Export the model for use in the server file
module.exports = Post;