const Task=require('../models/Task');
const {fail}=require('../utils/http');
exports.create=async(req,res)=>res.status(201).json(await Task.create(req.body));
exports.list=async(req,res)=>{
 const {search,status,priority,category,sort='createdDesc'}=req.query;
 const filter={};
 for(const [key,value] of Object.entries({search,status,priority,category,sort})) if(value!==undefined&&typeof value!=='string') throw fail(400,`Invalid ${key}`);
 if(search) filter.title={$regex:search.slice(0,120).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),$options:'i'};
 if(status){if(!['Pending','In Progress','Completed'].includes(status)) throw fail(400,'Invalid status');filter.status=status;}
 if(priority){if(!['Low','Medium','High'].includes(priority)) throw fail(400,'Invalid priority');filter.priority=priority;}
 if(category) filter.category=category;
 const sorts={createdDesc:{createdAt:-1},createdAsc:{createdAt:1},dueAsc:{dueDate:1},dueDesc:{dueDate:-1}};
 if(!Object.hasOwn(sorts,sort)) throw fail(400,'Invalid sort');
 res.json(await Task.find(filter).sort({...sorts[sort],_id:1}));
};
exports.get=async(req,res)=>{const task=await Task.findById(req.params.id);if(!task)throw fail(404,'Task not found');res.json(task);};
exports.update=async(req,res)=>{const task=await Task.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!task)throw fail(404,'Task not found');res.json(task);};
exports.remove=async(req,res)=>{if(!await Task.findByIdAndDelete(req.params.id))throw fail(404,'Task not found');res.status(204).end();};
exports.stats=async(req,res)=>{
 const [result]=await Task.aggregate([{$facet:{status:[{$group:{_id:'$status',count:{$sum:1}}}],priority:[{$group:{_id:'$priority',count:{$sum:1}}}],recent:[{$sort:{createdAt:-1,_id:-1}},{$limit:5}]}}]);
 const status={'Pending':0,'In Progress':0,'Completed':0},priority={Low:0,Medium:0,High:0};
 result.status.forEach(x=>status[x._id]=x.count);result.priority.forEach(x=>priority[x._id]=x.count);
 const total=Object.values(status).reduce((a,b)=>a+b,0);
 res.json({total,status,priority,completion:total?Math.round(status.Completed/total*100):0,recent:result.recent});
};
