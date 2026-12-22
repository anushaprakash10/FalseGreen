import http from 'node:http';
import fs from 'node:fs';
import {snapshot} from './snapshot.mjs';
const pages=new Map([
  ['/summary.js','summary.js'],['/history.js','history.js'],
  ['/facts.js','facts.js'],['/horizon.svg','horizon.svg'],['/verdict.js','verdict.js'],['/handoff.js','handoff.js'],
  ['/','index.html'], ['/app.js','app.js'], ['/style.css','style.css'],
  ['/activity.js','activity.js'],['/log.js','log.js'],['/evidence.js','evidence.js'],
  ['/report.js','report.js'],['/matrix.js','matrix.js'],['/timeline.js','timeline.js']
]);
const mime={css:'text/css',html:'text/html',js:'text/javascript',svg:'image/svg+xml'};
function send(res,type,content) {
  res.setHeader('Content-Type',type+'; charset=utf-8');
  res.end(content);
}
const server=http.createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'");
  res.setHeader('X-Content-Type-Options','nosniff');
  if(!['127.0.0.1:4173','localhost:4173'].includes(req.headers.host)) return res.writeHead(403).end();
  if(req.method!=='GET') return res.writeHead(405).end();
  try {
    const route=req.url.split('?')[0];
    if(route==='/api/status')return send(res,'application/json',JSON.stringify(snapshot()));
    const page=pages.get(route);
    if(!page)return res.writeHead(404).end();
    send(res,mime[page.split('.').at(-1)],fs.readFileSync('dashboard/'+page));
  } catch {
    res.writeHead(503).end('No readable snapshot');
  }
});
server.listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
