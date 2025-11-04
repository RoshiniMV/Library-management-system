
const mongoose=require('mongoose');

const borrowerSchema = new mongoose.Schema({
  userId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  bookId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  quantity:{
    type: Number,
    required: true
  },
  price:{
    type:Number,
    required:true
  },
  purchaseDate:{
    type: Date,
    default:Date.now
  },
  active:{
    type: Boolean,
    default:true
  }
}, {
  timestamps: true
});

module.exports=mongoose.model('Borrower', borrowerSchema);
