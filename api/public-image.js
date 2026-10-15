const CONTENT_BRANCH=process.env.VERCEL_ENV==='production'?'main':'mingo-v1-review';
// Only serve images belonging to currently published review-branch articles.
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store, max-age=0');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET')return res.status(405).end();
 if(!process.env.GITHUB_REPO_TOKEN)return res.status(503).end();
 const id=typeof req.query.id==='string'?req.query.id:'';
 if(!/^[a-z0-9-]{1,80}$/.test(id))return res.status(400).end();
 const headers={Accept:'application/vnd.github+json',Authorization:'Bearer '+process.env.GITHUB_REPO_TOKEN,'X-GitHub-Api-Version':'2022-11-28'};
 try{
  const base='https://api.github.com/repos/ingbaker-bot/mingo-baobao/contents/';
  const m=await fetch(base+'data/dms.json?ref='+CONTENT_BRANCH,{headers});
  if(!m.ok)throw Error('manifest');
  const manifest=await m.json();
  const doc=JSON.parse(Buffer.from(manifest.content.replace(/\s/g,''),'base64').toString('utf8'));
  const item=(doc.items||[]).find(x=>x.id===id&&x.status==='published');
  if(!item||typeof item.image!=='string'||!/^assets\/dm\/[a-f0-9]{24}\.(png|jpg|webp)$/.test(item.image))return res.status(404).end();
  const r=await fetch(base+item.image+'?ref='+CONTENT_BRANCH,{headers});
  if(!r.ok)throw Error('image');
  const file=await r.json();
  const bytes=Buffer.from(file.content.replace(/\s/g,''),'base64');
  if(bytes.length>4_000_000)throw Error('size');
  const mime=item.image.endsWith('.png')?'image/png':item.image.endsWith('.webp')?'image/webp':'image/jpeg';
  res.setHeader('Content-Type',mime);return res.status(200).send(bytes);
 }catch{return res.status(502).end()}
};