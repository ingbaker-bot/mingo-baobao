// Public read-only feed for the V1.7 review branch. Never exposes drafts or editor metadata.
const REPO='ingbaker-bot/mingo-baobao',BRANCH=process.env.VERCEL_ENV==='production'?'main':process.env.VERCEL_GIT_COMMIT_REF==='fix/share-actions-v1'?'fix/share-actions-v1':'mingo-v1-review';
module.exports=async function handler(req,res){
  res.setHeader('Cache-Control','no-store, max-age=0');
  if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
  if(!process.env.GITHUB_REPO_TOKEN)return res.status(503).json({error:'內容服務尚未啟用'});
  try{
    const r=await fetch('https://api.github.com/repos/'+REPO+'/contents/data/dms.json?ref='+BRANCH,{
      headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+process.env.GITHUB_REPO_TOKEN,'X-GitHub-Api-Version':'2022-11-28'},
      cache:'no-store'
    });
    if(!r.ok)throw Error('GitHub '+r.status);
    const file=await r.json();
    const manifest=JSON.parse(Buffer.from(file.content.replace(/\s/g,''),'base64').toString('utf8'));
    if(!Array.isArray(manifest.items))throw Error('Invalid manifest');
    const items=manifest.items.filter(x=>x&&x.status==='published'&&typeof x.id==='string'&&typeof x.title==='string')
      .map(x=>({id:x.id,title:x.title,category:x.category||'',summary:x.summary||'',body:x.body||'',viewpoint:x.viewpoint||'',reminder:x.reminder||'',sourceText:x.sourceText||'',source:x.source||'',image:x.image||'',updatedAt:x.updatedAt||''}));
    return res.status(200).json({items,updatedAt:manifest.updatedAt||'',environment:process.env.VERCEL_ENV==='production'?'production':'review'});
  }catch(e){return res.status(502).json({error:'公開文章讀取失敗，請稍後重試'})}
};
