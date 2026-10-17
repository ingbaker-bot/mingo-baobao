// 敏哥報報 V1.6 — GitHub OAuth + server-side role-based publishing.
// All endpoints fail closed until environment variables are configured.
const crypto = require('node:crypto');
const REPO = 'ingbaker-bot/mingo-baobao';
const BRANCH = process.env.VERCEL_ENV==='production'?'main':process.env.VERCEL_GIT_COMMIT_REF==='fix-dm-upload-progress-v1'?'fix-dm-upload-progress-v1':null; // Fail closed for unknown Preview branches.
const PATH = 'data/dms.json';
const cookieName='mingo_v14_session';
const envNames=['PUBLIC_BASE_URL','GITHUB_OAUTH_CLIENT_ID','GITHUB_OAUTH_CLIENT_SECRET','GITHUB_REPO_TOKEN','SESSION_SECRET','ADMIN_EMAILS']; // EDITOR_EMAILS is optional until an assistant is added.
const json=(res,code,obj)=>res.status(code).setHeader('Cache-Control','no-store').json(obj);
function configured(){if(!BRANCH)return false;if(process.env.VERCEL_ENV==='production'&&process.env.PUBLIC_BASE_URL!=='https://mingo-baobao.vercel.app')return false;return envNames.every(k=>!!process.env[k]) && process.env.SESSION_SECRET.length>=32 && /^https:\/\//.test(process.env.PUBLIC_BASE_URL)}
function origin(){return (process.env.VERCEL_ENV==='preview' && process.env.VERCEL_URL?'https://'+process.env.VERCEL_URL:process.env.PUBLIC_BASE_URL).replace(/\/$/,'')}
function hmac(v){return crypto.createHmac('sha256',process.env.SESSION_SECRET).update(v).digest('base64url')}
function signed(v){return v+'.'+hmac(v)}
function verified(s){if(!s||typeof s!=='string')return null;const i=s.lastIndexOf('.');if(i<1)return null;const a=s.slice(0,i),b=s.slice(i+1),want=hmac(a);if(b.length!==want.length||!crypto.timingSafeEqual(Buffer.from(b),Buffer.from(want)))return null;return a}
function cookies(req){return Object.fromEntries((req.headers.cookie||'').split(';').map(x=>{const i=x.indexOf('=');return i<0?['','']:[x.slice(0,i).trim(),decodeURIComponent(x.slice(i+1).trim())]}))}
function setCookie(res,name,value,maxAge,httpOnly=true){res.setHeader('Set-Cookie',[...(res.getHeader('Set-Cookie')||[]),name+'='+encodeURIComponent(value)+'; Path=/; Max-Age='+maxAge+'; Secure; SameSite=Lax'+(httpOnly?'; HttpOnly':'')])}
function parseSession(req){try{const data=verified(cookies(req)[cookieName]);if(!data)return null;const s=JSON.parse(Buffer.from(data,'base64url').toString());if(s.exp<Date.now()||!['admin','editor'].includes(s.role))return null;return s}catch{return null}}
function role(email){const e=email.toLowerCase();const admins=(process.env.ADMIN_EMAILS||'').toLowerCase().split(',').map(x=>x.trim());const editors=(process.env.EDITOR_EMAILS||'').toLowerCase().split(',').map(x=>x.trim());return admins.includes(e)?'admin':editors.includes(e)?'editor':null}
function csrf(req,s){const expected=req.headers['x-csrf-token'];return typeof expected==='string'&&expected===s.csrf&&req.headers.origin===origin()}
async function github(path,opts={}){const response=await fetch('https://api.github.com/repos/'+REPO+'/contents/'+path+(opts.method?'':'?ref='+BRANCH),{...opts,headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:'Bearer '+process.env.GITHUB_REPO_TOKEN,'Content-Type':'application/json',...(opts.headers||{})}});const data=await response.json().catch(()=>({}));if(!response.ok){const err=new Error('GitHub API '+response.status);err.status=response.status;throw err}return data}
async function readManifest(){const file=await github(PATH);const doc=JSON.parse(Buffer.from(file.content.replace(/\s/g,''),'base64').toString('utf8'));if(!Array.isArray(doc.items))throw Error('Invalid manifest');return {doc,sha:file.sha}}
async function writeManifest(doc,sha){doc.updatedAt=new Date().toISOString().slice(0,10);await github(PATH,{method:'PUT',body:JSON.stringify({message:'V1.6: update DM review data (including trash)',content:Buffer.from(JSON.stringify(doc,null,2)+'\n').toString('base64'),sha,branch:BRANCH})})}
function validText(v,max=3000){return typeof v==='string'&&v.length<=max}
function sanitize(input){
 if(!input||typeof input!=='object')return null;
 const fields=['title','category','summary','body','viewpoint','reminder','source','sourceText'];
 if(fields.some(k=>!validText(input[k]||'',k==='body'?12000:3000)))return null;
 const title=(input.title||'').trim();
 if(!title||title.length>160)return null;
 const source=(input.source||'').trim();
 if(source){try{if(new URL(source).protocol!=='https:')return null}catch{return null}}
 const image=input.image||'';
 const imagePattern=new RegExp('^assets/dm/[a-f0-9]{24}[.](jpg|png|webp)$');
 if(typeof image!=='string'||(image&&!imagePattern.test(image)))return null;
 return {title,category:(input.category||'未分類').trim(),summary:(input.summary||'').trim(),body:(input.body||'').trim(),viewpoint:(input.viewpoint||'').trim(),reminder:(input.reminder||'').trim(),sourceText:(input.sourceText||'').trim(),source,...(image?{image}:{})};
}
function respondError(res,e){return json(res,e.status===409?409:e.status===401?401:500,{error:e.status===409?'資料版本衝突，請重新載入':e.status===401?'未授權':'操作失敗，請稍後重試'})}
module.exports=async function handler(req,res){
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Cache-Control','no-store');
 if(req.method==='GET' && req.url.split('?')[0]==='/api/admin' && new URL(req.url,'https://example.invalid').searchParams.get('action')==='diagnostics' && process.env.VERCEL_ENV==='preview')return json(res,200,{environment:'preview',branchIsolated:BRANCH==='fix-dm-upload-progress-v1',authConfigured:configured(),missingKeys:envNames.filter(k=>!process.env[k]),callbackOrigin:origin()});
 if(!configured())return json(res,503,{error:'管理功能尚未啟用：缺少伺服器端安全設定。'});
 const url=new URL(req.url,origin());const action=url.searchParams.get('action')||'session';
 if(action==='login'&&req.method==='GET'){
  const state=crypto.randomBytes(24).toString('base64url');setCookie(res,'mingo_v14_oauth',signed(state),600);
  const params=new URLSearchParams({client_id:process.env.GITHUB_OAUTH_CLIENT_ID,redirect_uri:origin()+'/api/admin?action=callback',scope:'read:user user:email',state});
  res.statusCode=302;res.setHeader('Location','https://github.com/login/oauth/authorize?'+params);return res.end();
 }
 if(action==='callback'&&req.method==='GET'){
  const state=url.searchParams.get('state'),code=url.searchParams.get('code'),saved=verified(cookies(req).mingo_v14_oauth);setCookie(res,'mingo_v14_oauth','',0);
  if(!state||!code||!saved||state!==saved)return json(res,403,{error:'OAuth state 無效'});
  try{
   const tokenResp=await fetch('https://github.com/login/oauth/access_token',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({client_id:process.env.GITHUB_OAUTH_CLIENT_ID,client_secret:process.env.GITHUB_OAUTH_CLIENT_SECRET,code,redirect_uri:origin()+'/api/admin?action=callback'})});
   const token=await tokenResp.json();if(!token.access_token)throw Error('oauth');
   const emailsResp=await fetch('https://api.github.com/user/emails',{headers:{Authorization:'Bearer '+token.access_token,Accept:'application/vnd.github+json','User-Agent':'mingo-baobao-admin'}});if(!emailsResp.ok)throw Error('emails');const emails=await emailsResp.json();
   const verifiedEmails=emails.filter(x=>x.verified).map(x=>x.email.toLowerCase());const matched=verifiedEmails.map(email=>({email,role:role(email)})).filter(x=>x.role).sort((a,b)=>a.role==='admin'?-1:1)[0];
   if(!matched)return json(res,403,{error:'此 GitHub 帳號未列入授權名單'});
   const s={email:matched.email,role:matched.role,csrf:crypto.randomBytes(24).toString('base64url'),exp:Date.now()+8*60*60*1000};setCookie(res,cookieName,signed(Buffer.from(JSON.stringify(s)).toString('base64url')),8*60*60);
   res.statusCode=302;res.setHeader('Location',origin()+'/dm-admin-v17.html');return res.end()
  }catch{return json(res,401,{error:'登入失敗，請重新嘗試'})}
 }
 const session=parseSession(req);
 if(action==='session'&&req.method==='GET')return json(res,200,{authenticated:!!session,role:session?.role||null,email:session?.email||null,csrf:session?.csrf||null});
 if(!session)return json(res,401,{error:'請先登入'});
 if(req.method==='POST'&&!csrf(req,session))return json(res,403,{error:'安全驗證失敗，請重新整理'});
 if(action==='logout'&&req.method==='POST'){setCookie(res,cookieName,'',0);return json(res,200,{ok:true})}
 if(action==='list'&&req.method==='GET'){try{const {doc}=await readManifest();return json(res,200,{items:doc.items.filter(x=>x.status!=='deleted')})}catch(e){return respondError(res,e)}}
 if(action==='trash'&&req.method==='GET'){if(session.role!=='admin')return json(res,403,{error:'僅管理員可查看垃圾桶'});try{const {doc}=await readManifest();return json(res,200,{items:doc.items.filter(x=>x.status==='deleted')})}catch(e){return respondError(res,e)}}
 if(action==='trashAction'&&req.method==='POST'){
  if(session.role!=='admin')return json(res,403,{error:'僅敏哥管理員可以移至垃圾桶或還原'});
  const id=req.body?.id,operation=req.body?.operation;
  if(typeof id!=='string'||! /^[a-z0-9-]{1,80}$/.test(id)||!['delete','restore'].includes(operation))return json(res,400,{error:'操作或文章 ID 不正確'});
  try{const {doc,sha}=await readManifest();const item=doc.items.find(x=>x.id===id);if(!item)return json(res,404,{error:'找不到文章'});
   if(operation==='delete'){
    if(item.status==='published')return json(res,409,{error:'已發布文章必須先下架，才能移至垃圾桶'});
    if(item.status==='deleted')return json(res,200,{ok:true,status:'deleted',alreadyDone:true});
    item.previousStatus=item.status;item.status='deleted';item.deletedAt=new Date().toISOString();
   }else{
    if(item.status!=='deleted')return json(res,409,{error:'此文章不在垃圾桶中'});
    item.status='draft';delete item.deletedAt;delete item.previousStatus;
   }
   item.updatedAt=new Date().toISOString().slice(0,10);item.lastActionBy=session.email;
   await writeManifest(doc,sha);return json(res,200,{ok:true,status:item.status})
  }catch(e){return respondError(res,e)}
 }
 if(action==='saveLineShare'&&req.method==='POST'){
  const id=req.body?.id,shareText=req.body?.shareText;
  if(typeof id!=='string'||! /^[a-z0-9-]{1,80}$/.test(id)||typeof shareText!=='string'||shareText.length>6000)return json(res,400,{error:'文章 ID 或 LINE 分享文格式錯誤（最多 6000 字）'});
  try{
   const {doc,sha}=await readManifest(),item=doc.items.find(x=>x.id===id);
   if(!item||item.status==='deleted')return json(res,404,{error:'找不到文章'});
   if(item.status!=='published')return json(res,409,{error:'文章尚未發布，請先完成審核與發布'});
   item.lineShareText=shareText.trim();
   item.lineShareUpdatedAt=new Date().toISOString();
   item.lineShareUpdatedBy=session.email;
   // LINE 文案獨立保存，不更動文章正文、發布狀態或 DM 圖片。
   await writeManifest(doc,sha);
   return json(res,200,{ok:true,lineShareText:item.lineShareText});
  }catch(e){return respondError(res,e)}
 }
 if(action==='save'&&req.method==='POST'){
  const fields=sanitize(req.body);if(!fields)return json(res,400,{error:'資料格式錯誤，請確認標題與網址'});
  const requestId=req.body?.requestId; if(requestId!==undefined&&(typeof requestId!=='string'||! /^[a-zA-Z0-9-]{8,90}$/.test(requestId)))return json(res,400,{error:'請求識別碼格式錯誤'});
  const id=req.body?.id; if(id!==undefined&&(!/^([a-z0-9-]{1,80})$/.test(id)))return json(res,400,{error:'文章 ID 格式錯誤'});
  try{const {doc,sha}=await readManifest();const prior=requestId?doc.items.find(x=>x.requestId===requestId):null;if(prior&&!id)return json(res,200,{ok:true,item:prior,alreadySaved:true});
   const old=id?doc.items.find(x=>x.id===id):null;if(id&&!old)return json(res,404,{error:'找不到指定文章'});if(old?.status==='deleted')return json(res,409,{error:'文章已在垃圾桶，請先還原'});const newId=id||'dm-'+crypto.randomBytes(8).toString('hex');const now=new Date().toISOString().slice(0,10);
   const updated={...old,...fields,id:newId,...(requestId?{requestId}:{}),status:old?.status==='published'?'review':session.role==='admin'?'draft':'draft',updatedAt:now};if(old){doc.items=doc.items.map(x=>x.id===id?updated:x)}else{doc.items.unshift(updated)}await writeManifest(doc,sha);return json(res,200,{ok:true,item:updated})
  }catch(e){return respondError(res,e)}
 }
 if(action==='transition'&&req.method==='POST'){
  const id=req.body?.id,target=req.body?.target;
  if(typeof id!=='string'||!['review','approved','published','draft'].includes(target))return json(res,400,{error:'狀態或文章 ID 錯誤'});
  try{const {doc,sha}=await readManifest(),item=doc.items.find(x=>x.id===id);if(!item)return json(res,404,{error:'文章不存在'});if(item.status==='deleted')return json(res,409,{error:'垃圾桶文章不可變更發布狀態'});
   const allowed=session.role==='admin'?{draft:['published','review'],review:['published','draft'],approved:['published','draft'],published:['draft']}:{draft:['review'],review:[],approved:[],published:[]};
   if(!(allowed[item.status]||[]).includes(target))return json(res,403,{error:'目前角色或狀態不允許此操作'});
   if(target==='published'&&(!item.image||typeof item.image!=='string'))return json(res,400,{error:'發布前必須上傳正式 DM 圖片，並完成預覽確認'});
   item.status=target;item.updatedAt=new Date().toISOString().slice(0,10);item.lastActionBy=session.email;await writeManifest(doc,sha);return json(res,200,{ok:true,status:target})
  }catch(e){return respondError(res,e)}
 }
 if(action==='upload'&&req.method==='POST'){
  const filename=req.body?.filename,mime=req.body?.mime,data=req.body?.data;
  if(typeof filename!=='string'||!/^[-a-zA-Z0-9_.]{1,90}$/.test(filename)||!['image/jpeg','image/png','image/webp'].includes(mime)||typeof data!=='string'||data.length>5_000_000||!/^[-A-Za-z0-9+/=]+$/.test(data))return json(res,400,{error:'圖片格式或大小不符'});
  const buf=Buffer.from(data,'base64');const jpg=buf.length>3&&buf[0]===255&&buf[1]===216&&buf[2]===255,png=buf.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')),webp=buf.toString('ascii',0,4)==='RIFF'&&buf.toString('ascii',8,12)==='WEBP';
  if(buf.length>3_500_000||!(mime==='image/jpeg'&&jpg||mime==='image/png'&&png||mime==='image/webp'&&webp))return json(res,400,{error:'圖片驗證失敗'});
  const ext=mime==='image/jpeg'?'jpg':mime==='image/png'?'png':'webp';const path='assets/dm/'+crypto.randomBytes(12).toString('hex')+'.'+ext;
  try{await github(path,{method:'PUT',body:JSON.stringify({message:'V1.4: upload DM image to review branch',content:buf.toString('base64'),branch:BRANCH})});return json(res,200,{ok:true,path})}catch(e){return respondError(res,e)}
 }
 return json(res,404,{error:'不支援的操作'});
};
