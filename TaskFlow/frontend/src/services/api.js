import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api',timeout:12000});
export const tasks={list:params=>api.get('/tasks',{params}).then(r=>r.data),stats:()=>api.get('/tasks/stats').then(r=>r.data),get:id=>api.get(`/tasks/${id}`).then(r=>r.data),create:data=>api.post('/tasks',data),update:(id,data)=>api.put(`/tasks/${id}`,data),remove:id=>api.delete(`/tasks/${id}`)};
export const message=e=>e.response?.data?.message||'Unable to reach the server. Check your connection and try again.';
