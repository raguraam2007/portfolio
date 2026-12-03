require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');
const app = express();
const PORT = process.env.PORT || 3000;
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, {recursive:true});
const db = new Database(path.join(dataDir, 'portfolio.db'));
db.exec(`CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, description TEXT NOT NULL, technologies TEXT NOT NULL, link TEXT DEFAULT '', created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`);
if (db.prepare('SELECT COUNT(*) n FROM projects').get().n === 0) {
 const insert = db.prepare('INSERT INTO projects(title,description,technologies,link) VALUES(?,?,?,?)');
 insert.run('Smart Water Management System','An IoT concept that monitors tank levels and helps control water flow automatically.','IoT, Sensors, Embedded Systems','');
 insert.run('Automatic Charger Switch','A concept for automating charging when a device reaches a low-battery threshold.','IoT, Automation, Electronics','');
}
app.use(express.json({limit:'20kb'}));
app.use(express.static(path.join(__dirname,'public')));
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.get('/api/projects',(req,res)=>res.json(db.prepare('SELECT * FROM projects ORDER BY id DESC').all()));
app.post('/api/projects',(req,res)=>{
 const {title,description,technologies,link=''}=req.body||{};
 if (![title,description,technologies].every(v=>typeof v==='string'&&v.trim())) return res.status(400).json({error:'Title, description and technologies are required.'});
 if(title.length>80||description.length>500||technologies.length>160||link.length>300) return res.status(400).json({error:'A field is too long.'});
 if(link&&!/^https?:\/\/\S+$/i.test(link)) return res.status(400).json({error:'Link must start with http:// or https://.'});
 const result=db.prepare('INSERT INTO projects(title,description,technologies,link) VALUES(?,?,?,?)').run(title.trim(),description.trim(),technologies.trim(),link.trim());
 res.status(201).json(db.prepare('SELECT * FROM projects WHERE id=?').get(result.lastInsertRowid));
});
app.delete('/api/projects/:id',(req,res)=>{const id=Number(req.params.id);if(!Number.isInteger(id)||id<1)return res.status(400).json({error:'Invalid ID'});const r=db.prepare('DELETE FROM projects WHERE id=?').run(id);if(!r.changes)return res.status(404).json({error:'Project not found'});res.json({message:'Deleted'});});
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
app.listen(PORT,()=>console.log(`Portfolio running at http://localhost:${PORT}`));
