const mongoose = require('mongoose');
const categorySchema = mongoose.Schema({
    name:{
        type:String,
        require:true
    },
 
    images:[
        {
            type:String,
            required:true
        }
    ],
    color:{
        type:String,
        required:true
    }
})
exports.Category = mongoose.model('Category',categorySchema);