import { getStore } from '@netlify/blobs';
import { randomUUID } from 'node:crypto';
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
export function makeHandler(storeFactory){return async function(request){
 try{
 const store=storeFactory();
 if(request.method==='GET'){
 const {blobs}=await store.list({prefix:'message/'});
 const rows=(await Promise.all(blobs.map(b=>store.get(b.key,{type:'json'})))).filter(Boolean);
 rows.sort((a,b)=>b.created.localeCompare(a.created)||b.id.localeCompare(a.id));
 return json(rows);
 }
 if(request.method!=='POST')return json({error:'Method not allowed'},405);
 let d;try{d=await request.json()}catch{return json({error:'Invalid message'},400)}
 if(!d||typeof d!=='object')return json({error:'Invalid message'},400);
 const body=typeof d.body==='string'?d.body.trim():'';
 if(!body||body.length>1000)return json({error:'Enter a message of 1–1000 characters.'},400);
 let child=typeof d.child==='string'?d.child.trim():'';const parent=d.parent??null;
 if(parent!==null){
 if(typeof parent!=='string'||!/^[a-f0-9-]{36}$/.test(parent))return json({error:'Invalid reply'},400);
 const original=await store.get('message/'+parent,{type:'json'});
 if(!original||original.parent!==null)return json({error:'Post not found'},404);
 child=original.child;
 }
 if(!child||child.length>100)return json({error:'Enter a Chris Child name.'},400);
 const id=randomUUID();const row={id,child,body,parent,created:new Date().toISOString()};
 await store.setJSON('message/'+id,row);
 return json({ok:true,id},201);
 }catch(e){console.error('Wall storage error',e?.name);return json({error:'Storage unavailable. Please try again.'},503)}
}}
export default makeHandler(()=>getStore({name:'secret-santa-wall',consistency:'strong'}));
