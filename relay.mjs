import {model} from './model.mjs';
import {pipeline} from 'node:stream/promises';
import http from 'node:http';
import {Readable} from 'node:stream';

export async function withSchema(schema, callback, request=fetch) {
  const server = http.createServer(async (req, res) => {
    try {
      if(!['/api/chat','/api/show','/api/tags','/api/ps','/api/version'].includes(req.url))return res.writeHead(404).end();
      let body = '';
      for await (const chunk of req) {
        body += chunk;
      }

      if (req.url === '/api/chat') {
        const data = JSON.parse(body);
        if(data.model!==model)return res.writeHead(400).end();
        data.think = false;
        data.options = {
          ...data.options,
          temperature: 0.2,
          num_predict: 256,
          num_ctx: 16384
        };

        data.format=schema;
        body = JSON.stringify(data);
      }

      const r = await request(`http://127.0.0.1:11434${req.url}`, {
        method: req.method,
        body:body||undefined,
        headers: { 'content-type': 'application/json' }
      });

      res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json' });
      await pipeline(Readable.fromWeb(r.body),res);
    } catch {
      res.destroy();
    }
  });

  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
  try {return await callback(server.address().port);}
  finally {server.close();server.closeAllConnections();}
}
