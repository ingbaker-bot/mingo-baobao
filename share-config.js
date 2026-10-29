(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.MingoShare=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const intros={
  'dm-48bba3ddb3a0e1a0':'漲了捨不得賣，跌了又不敢買，投資決定總被心情左右嗎？從范蠡的買賣智慧，一起思考如何先訂原則，再面對市場起伏。',
  'dm-cec243a1d873dba0':'📉 股市一直漲，怕錯過；真的跌下來，卻又不敢買？為什麼市場越熱，我們越有信心；市場下跌，反而開始懷疑自己？',
  'dm-5241bc8900c75153':'好公司、好房子，就代表任何價格買進都划算嗎？從范蠡的理財智慧，一起分辨價格與價值，重新檢視投資判斷。',
  'dm-5f93af3fc481ac3c':'市場熱了才想投資，會不會少了準備的時間？從「旱則資舟，水則資車」的古代智慧，一起思考環境改變前可以做的布局。',
  'dm-b9e6b3de430368ae':'遇到不順，真的只剩下倒楣嗎？透過《凡事發生皆有利於我》的一趟神祕旅程，一起換個角度看困境，思考人生下一步。',
  'mingo-book-001-miracle-morning':'每天醒來就忙著看手機、回訊息，有留時間給自己嗎？從《早起的奇蹟》六項晨間練習，一起想想如何照顧未來的自己。',
  'dm-eab836b02a8b8e22':'家裡說好怎麼分，為什麼最後還有爭議？從房地過戶與替孫子投保的法院案例，一起確認家庭安排有哪些細節需要留下證據。',
  'dm-ab0f9f2f40a90da0':'結婚請假，天數與申請條件該怎麼確認？籌備婚禮、安排蜜月之前，一起看看公告內容，別把標題直接當成每個人的適用結果。',
  'dm-220c24be5546dfa8':'薪水除了底薪，還有加班費、津貼或業績獎金，勞保申報有一起算嗎？一起檢視薪資內容，確認投保薪資與適用規定。',
  'dm-8fef62e3d8e47db8':'爸爸給兒子資金，投資賺了錢，也都算爸爸的贈與嗎？從資金來源與實際投資安排，一起看看判斷前需要確認哪些事。'
 };
 const plain=v=>String(v||'').replace(/\s+/g,' ').trim();
 function intro(x){
  if(intros[x.id])return intros[x.id];
  let s=plain(x.shareIntro)||'讀完「'+title(x)+'」，你最想和家人討論什麼？一起閱讀敏哥整理的專題、觀點與提醒，找出值得進一步確認的重點。';
  if(Array.from(s).length>70){const short=Array.from(s).slice(0,69).join('');const end=Math.max(short.lastIndexOf('。'),short.lastIndexOf('？'),short.lastIndexOf('！'));s=end>=39?short.slice(0,end+1):short+'…'}
  if(Array.from(s).length<40)s+=' 一起閱讀敏哥整理的完整專題、觀點與提醒，確認適用條件與相關細節，找出值得進一步討論的重點。';
  return Array.from(s).slice(0,70).join('');
 }
 const title=x=>String(x.title||'敏哥報報').split(/\r?\n/).find(v=>v.trim())?.trim()||'敏哥報報';
 const url=(x,origin)=>new URL('/api/share?id='+encodeURIComponent(x.id),origin).href;
 const message=(x,origin)=>'【敏哥報報】'+title(x)+'\n\n'+intro(x)+'\n\n🔗 閱讀完整專題\n'+url(x,origin);
 function heading(x){
  const lines=String(x.title||'敏哥報報').split(/\r?\n/).map(v=>v.trim()).filter(Boolean);
  const series=lines.length>1&&/EP\d+/i.test(lines[1])?lines[1]:'';
  return {title:lines[0]||'敏哥報報',series,subtitle:lines.slice(series?2:1).join(' ')};
 }
 const line=(x,origin)=>'https://line.me/R/share?text='+encodeURIComponent(message(x,origin));
 const email=(x,origin)=>'mailto:?subject='+encodeURIComponent('【敏哥報報】'+title(x))+'&body='+encodeURIComponent(message(x,origin).replace(/\n/g,'\r\n'));
 const gmail=(x,origin)=>'https://mail.google.com/mail/?view=cm&fs=1&su='+encodeURIComponent('【敏哥報報】'+title(x))+'&body='+encodeURIComponent(message(x,origin));
 return {intro,title,url,message,heading,line,email,gmail};
});
