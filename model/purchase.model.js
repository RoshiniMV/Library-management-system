const mongoose=require('mongoose');
const Schema=mongoose.Schema;

const purchaseSchema = new Schema({
  userId:{ type: Schema.Types.ObjectId, ref: 'User', required: true },
  bookId:{ type: Schema.Types.ObjectId, ref: 'Book', required: true },
quantity:{ type: Number, required: true, default: 1 },
price:{type: Number, required: true },

  purchaseDate:{ type: Date, default: Date.now },
  active:{ type: Boolean, default: true }
}, { timestamps: true });

module.exports=mongoose.model('Purchase',purchaseSchema);