const mongoose= require('mongoose');
const Schema=mongoose.Schema;

const returnSchema=new Schema({
    userId:{ type: Schema.Types.ObjectId, ref: 'user', required: true },
    bookId:{ type: Schema.Types.ObjectId, ref: 'Book', required: true },
    returnDate: { type: Date, default: Date.now }
},{timestamps:true});

module.exports= mongoose.model('Return', returnSchema);
