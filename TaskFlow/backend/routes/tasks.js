const router=require('express').Router();
const c=require('../controllers/tasks');const {wrap}=require('../utils/http');const v=require('../middleware/validate');
router.get('/stats',wrap(c.stats));
router.route('/').get(wrap(c.list)).post(v.task,wrap(c.create));
router.route('/:id').all(v.id).get(wrap(c.get)).put(v.task,wrap(c.update)).delete(wrap(c.remove));
module.exports=router;
