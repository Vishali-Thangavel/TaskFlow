const mongoose = require('mongoose');
const schema = new mongoose.Schema({
 title: {type:String, required:true, trim:true, maxlength:120},
 description:{type:String, trim:true, maxlength:2000, default:''},
 dueDate:{type:Date, required:true},
 priority:{type:String, enum:['Low','Medium','High'], default:'Medium'},
 status:{type:String, enum:['Pending','In Progress','Completed'], default:'Pending'},
 category:{type:String, required:true, trim:true, maxlength:60}
},{timestamps:true});
module.exports = mongoose.model('Task',schema);
