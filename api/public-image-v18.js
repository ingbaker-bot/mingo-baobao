const CONTENT_BRANCH=process.env.VERCEL_ENV==='production'?'main':process.env.VERCEL_GIT_COMMIT_REF==='fix/share-actions-v1'?'fix/share-actions-v1':'mingo-v1-review';
// V1.8: live image proxy, including GitHub files larger than 1MB.
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET')return res.status(405).end();
 const id=typeof req.query.id==='string'?req.query.id:'';
 if(!/^[a-z0-9-]{1,80}$/.test(id))return res.status(400).end();
 const token=process.env.GITHUB_REPO_TOKEN;
 if(!token)return res.status(503).end();
 const h={Accept:'application/vnd.github+json',Authorization:'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28'};
 const base='https://api.github.com/repos/ingbaker-bot/mingo-baobao/';
 try{
  const m=await fetch(base+'contents/data/dms.json?ref='+CONTENT_BRANCH,{headers:h,cache:'no-store'});
  if(!m.ok)throw Error('manifest '+m.status);
  const mf=await m.json();
  const doc=JSON.parse(Buffer.from(mf.content.replace(/\s/g,''),'base64').toString('utf8'));
  const item=(doc.items||[]).find(x=>x.id===id&&x.status==='published');
  if(!item||!/^assets\/dm\/[a-f0-9]{24}\.(png|jpg|webp)$/.test(item.image||''))return res.status(404).end();
  const metaResp=await fetch(base+'contents/'+item.image+'?ref='+CONTENT_BRANCH,{headers:h,cache:'no-store'});
  if(!metaResp.ok)throw Error('image metadata '+metaResp.status);
  const meta=await metaResp.json();
  if(!meta.sha||meta.size>3_600_000)throw Error('size');
  // Contents API omits base64 for images over 1MB; Git Blob API does not.
  let raw=meta.encoding==='base64'&&meta.content?meta.content:null;
  if(!raw){
   const b=await fetch(base+'git/blobs/'+encodeURIComponent(meta.sha),{headers:h,cache:'no-store'});
   if(!b.ok)throw Error('blob '+b.status);
   const blob=await b.json();
   if(blob.encoding!=='base64'||!blob.content)throw Error('blob encoding');
   raw=blob.content;
  }
  const bytes=Buffer.from(raw.replace(/\s/g,''),'base64');
  if(!bytes.length||bytes.length>3_600_000)throw Error('invalid size');
  res.setHeader('Content-Type',item.image.endsWith('.png')?'image/png':item.image.endsWith('.webp')?'image/webp':'image/jpeg');
  return res.status(200).send(bytes);
 }catch(e){console.error('public-image-v18:',e.message);return res.status(502).json({error:'圖片暫時無法載入'})}
};