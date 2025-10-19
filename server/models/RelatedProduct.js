const mongoose = require("mongoose");

const relatedProductSchema = mongoose.Schema({
    name: {
        type: String,
        require:true
    },
    description:{
        type:String,
        require:true
    },
    images:[
        {
            type:String,
            require:true
        }
    ],
  
    brand: {
       type:String,
       default:''
    },
    price:{
        type:Number,
        default: 0
    },
    oldprice:{
        type:Number,
        default: 0
    },
    catName:{
        type:String,
        default:''
    },
    subCatId:{
        type:String,
        default:''
    },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Category',
        require: true
    },
    subCat:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'subCat',
        require: true
    },
    countInStock:{
        type:Number,
        require:true
    },
    rating:{
        type:Number,
        default:0
    },
  
    isFeatured:{
        type:Boolean,
        default:false   
    },
    discount:{
        type:Number,
        require: true
    },
    productWeight:{
        type:String,
        default:null
    },
    
    productFlavor:{
        type:String,
        default:null
    },

    dateCreated:{
        type:Date,
        default: Date.now
    },


})
exports.RelatedProduct = mongoose.model('RelatedProduct',relatedProductSchema);