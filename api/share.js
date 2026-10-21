// Render the existing reader with article metadata in the initial HTML for link crawlers.
const fs=require('fs');
const path=require('path');
const share=require('../share-config');
const feed=require('./public-dms');
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store, max-age=0');
 res.setHeader('Content-Type','text/html; charset=utf-8');
 if(!['GET','HEAD'].includes(req.method))return res.status(405).end();
 const id=typeof req.query.id==='string'?req.query.id:'';
 if(!/^[a-z0-9-]{1,80}$/.test(id))return res.status(400).send('文章連結格式錯誤');
 try{
  let status=200,data;
  // Reuse the public feed's live branch selection and publication filter.
  await feed({method:'GET'},{setHeader(){},status(code){status=code;return this},json(value){data=value;return this}});
  if(status!==200)return res.status(status).send('文章暫時無法讀取，請稍後重試');
  const x=data.items.find(item=>item.id===id);
  if(!x)return res.status(404).send('文章不存在或已下架');
  const origin=process.env.VERCEL_ENV==='production'?'https://mingo-baobao.vercel.app':process.env.VERCEL_URL?'https://'+process.env.VERCEL_URL:'https://mingo-baobao-git-mingo-v1-review-bakers-projects-7acc656c.vercel.app';
  const url=share.url(x,origin),title=share.title(x)+'｜敏哥報報',description=share.intro(x);
  const image=new URL(x.image?'/api/public-image-v18?id='+encodeURIComponent(x.id):'/assets/mingo-q-cyclist.png',origin).href;
  const meta=[['og:type','article'],['og:locale','zh_TW'],['og:site_name','敏哥報報'],['og:title',title],['og:description',description],['og:url',url],['og:image',image],['og:image:alt',share.title(x)+'｜敏哥報報封面']].map(([key,value])=>'<meta property="'+key+'" content="'+escape(value)+'">').join('\n');
  let html=fs.readFileSync(path.join(process.cwd(),'reader-v20.html'),'utf8');
  html=html.replace(/<title>[^<]*<\/title>/,'<title>'+escape(title)+'</title>');
  html=html.replace('</head>',meta+'\n<meta name="description" content="'+escape(description)+'">\n<link rel="canonical" href="'+escape(url)+'"></head>');
  return res.status(200).send(req.method==='HEAD'?'':html);
 }catch(e){return res.status(502).send('文章暫時無法讀取，請稍後重試')}
};
