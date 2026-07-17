import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({

    image: {
        type: String,
        required: true
    },

    name:{
        type:String,
        required:true
    },

    price: {
        type: Number,
        required: true
    },

    language: {
        type: String,
        required: true,
        trim: true
    },

    duration: {
        type: String,
        required: true
    }

},
    {
        timestamps: true
    });

const Movie = mongoose.model("Movie", movieSchema);
export default Movie;