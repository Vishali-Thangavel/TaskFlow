const {fail}=require('../utils/http');
exports.id=(req,res,next)=> /^[a-f\d]{24}$/i.test(req.params.id) ? next() : next(fail(400,'Invalid task ID'));
exports.task=(req,res,next)=>{
 const b=req.body;
 if(!b || typeof b !== 'object' || Array.isArray(b)) return next(fail(400,'Expected a task object'));
 const fields=['title','description','dueDate','priority','status','category'];
 if(Object.keys(b).some(k=>!fields.includes(k))) return next(fail(400,'Unknown task field'));
 for(const [key,max] of [['title',120],['category',60]]) if(typeof b[key]!=='string'||!b[key].trim()||b[key].length>max) return next(fail(400,`${key} is required (max ${max} characters)`));
 if(b.description!==undefined&&(typeof b.description!=='string'||b.description.length>2000)) return next(fail(400,'Invalid description'));
 if(typeof b.dueDate!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(b.dueDate)||!Number.isFinite(Date.parse(b.dueDate))||new Date(b.dueDate).toISOString().slice(0,10)!==b.dueDate) return next(fail(400,'Enter a valid due date (YYYY-MM-DD)'));
 for(const [key,values] of [['priority',['Low','Medium','High']],['status',['Pending','In Progress','Completed']]]) if(b[key]!==undefined&&!values.includes(b[key])) return next(fail(400,`Invalid ${key}`));
 next();
};
