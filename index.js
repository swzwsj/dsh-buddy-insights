import { DatabaseSync } from 'node:sqlite';
import { createHmac,randomBytes } from 'node:crypto';
import { homedir } from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import {allowedRequest} from './http-guard.js';

export const name='dsh-buddy-insights';
export const inject=['webServer'];
const day=time=>new Date(time+8*3600000).toISOString().slice(0,10);
const sane=v=>Number.isSafeInteger(v)&&v>=0&&v<=1e12;
const modelName=v=>typeof v==='string'&&/^(deepseek|hy4|glm|kimi|gemini|gpt|claude|qwen|doubao|o[134])[-a-z0-9._]{0,54}$/i.test(v)?v:'其他模型';

// Only numeric counters and locally pseudonymised dimensions enter the database.
export function ledger(root){
  fs.mkdirSync(root,{recursive:true,mode:0o700});
  const db=new DatabaseSync(path.join(root,'usage.sqlite'));
  try {
    db.exec('PRAGMA busy_timeout=250; CREATE TABLE IF NOT EXISTS settings(id INTEGER PRIMARY KEY, salt TEXT);'+
      'CREATE TABLE IF NOT EXISTS calls(id TEXT PRIMARY KEY,day TEXT,workspace TEXT,model TEXT,edition TEXT,tokens INTEGER,reads INTEGER,prompt INTEGER,failed INTEGER);'+
      'CREATE INDEX IF NOT EXISTS by_day ON calls(day)');
    db.prepare('INSERT OR IGNORE INTO settings VALUES (1,?)').run(randomBytes(32).toString('hex'));
    const salt=db.prepare('SELECT salt FROM settings WHERE id=1').get().salt;
    const digest=s=>createHmac('sha256',salt).update(s).digest('hex');
    const put=db.prepare('INSERT OR IGNORE INTO calls VALUES (?,?,?,?,?,?,?,?,?)');
    const routes=new WeakMap();
    let lastDay;
    return {
      record(session,event){
        if(!session?.id||!event?.data)return;
        if(event.type==='request/header'){
          const config=event.data.header?.config||{};
          routes.set(session,{model:modelName(config.model),edition:config.provider==='buddy-panel'?'cn':config.provider==='buddy-panel-ai'?'international':'other'});
          return;
        }
        if(!['assistant/message','assistant/attempt'].includes(event.type)||!Number.isSafeInteger(event.seq))return;
        const now=Date.now(),stamp=Number.isSafeInteger(event.time)?event.time:now;
        if(stamp>now+300000||stamp<now-91*86400000)return;
        if(day(now)!==lastDay){
          db.prepare('DELETE FROM calls WHERE day < ?').run(day(now-89*86400000));
          lastDay=day(now);
        }
        const u=event.data.usage||{},r=routes.get(session)||{model:'其他模型',edition:'other'};
        const valid=sane(u.inputTokens)&&sane(u.outputTokens);
        const cache=sane(u.cacheReadTokens)&&sane(u.inputTokens)&&sane(u.cacheWriteTokens??0);
        const tokens=sane(u.totalTokens)?u.totalTokens:valid?u.inputTokens+u.outputTokens+(sane(u.cacheReadTokens)?u.cacheReadTokens:0)+(sane(u.cacheWriteTokens)?u.cacheWriteTokens:0):null;
        const work=session.header?.cwd;
        put.run(digest(JSON.stringify([session.id,event.seq])),day(stamp),work?digest(work).slice(0,8):'',r.model,r.edition,tokens,
          cache?u.cacheReadTokens:null,cache?u.inputTokens+u.cacheReadTokens+(u.cacheWriteTokens??0):null,
          event.type==='assistant/attempt'||event.data.interrupted?1:0);
      },
      read(){
        return db.prepare('SELECT day,workspace,model,edition,count(*) calls,count(tokens) samples,sum(tokens) tokens,sum(reads) reads,sum(prompt) prompt,sum(failed) failed FROM calls WHERE day>=? GROUP BY day,workspace,model,edition ORDER BY day DESC,model').all(day(Date.now()-89*86400000));
      },
      close(){db.close()}
    };
  } catch(e){db.close();throw e}
}
export function apply(ctx){
  let store,missed=0;
  try{store=ledger(path.join(process.env.DSH_HOME||path.join(homedir(),'.dsh'),name))}
  catch{ /* allow the user to open Settings for an actionable error */ }
  ctx.on('session/event',(session,event)=>{
    try{store?.record(session,event)}catch{missed++}
  });
  const dispose=ctx.webServer.register({kind:'exact',path:'/plugins/dsh-buddy-insights/usage',handler:async(req,res)=>{
    const reply=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))};
    if(req.method!=='GET'||!allowedRequest(req))return reply(403,{ok:false});
    try{return reply(200,{ok:true,today:day(Date.now()),rows:store.read(),missed})}
    catch{return reply(503,{ok:false})}
  }});
  ctx.effect(()=>()=>{dispose?.();store?.close()});
}
