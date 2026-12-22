import {createServer} from 'node:http'
import {createReadStream,statSync} from 'node:fs'
import {resolve,sep,extname} from 'node:path'
const root=resolve('dist'),port=Number(process.env.PORT||4381)
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',webp:'image/webp',xml:'application/xml',txt:'text/plain',json:'application/json',woff2:'font/woff2',mp4:'video/mp4'}
createServer((req,res)=>{
 res.setHeader('X-Robots-Tag','noindex')
 try{
 const url=new URL(req.url,'http://localhost')
 const f=resolve(root,'.'+decodeURIComponent(url.pathname))
 if(f!==root&&!f.startsWith(root+sep))throw Error()
 let file=f
 if(statSync(f).isDirectory()){
 if(!url.pathname.endsWith('/')){res.writeHead(308,{Location:url.pathname.replace(/^\/+/,'/')+'/'+url.search});return res.end()}
 file=resolve(f,'index.html')
 }
 const size=statSync(file).size
 let start=0,end=size-1
 const match=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
 if(match){start=Number(match[1]);end=match[2]?Math.min(end,+match[2]):end
 if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
 res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`)}
 res.writeHead(match?206:200,{'Content-Type':mime[extname(file).slice(1)]||'application/octet-stream','Content-Length':end-start+1,'Accept-Ranges':'bytes','Cache-Control':'no-cache'})
 if(req.method==='HEAD')return res.end()
 createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res)
 }catch{res.writeHead(404,{'Content-Type':'text/html'});res.end('<h1>Page not found</h1><a href="/learn/">Open Founder H-1B Learn</a>')}
}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port))
