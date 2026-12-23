{
const UI={
appT:["Học Game Design","Learn Game Design"],
heroT:["Trở thành Game Designer","Become a Game Designer"],
heroP:["{n} Unit, từ tài liệu thiết kế đến kinh nghiệm studio thực tế.","{n} units, from design documents to real studio practice."],
prog:["{a}/{b} bài đã xong","{a}/{b} lessons done"],
unit:["Unit","Unit"],nb:["Sổ tay","Notebook"],nbT:["Sổ tay kiến thức nhanh","Quick knowledge notebook"],
read:["Đọc sổ tay","Read notes"],lesson:["Làm bài","Practice"],done:["Hoàn thành","Complete"],
start:["Bắt đầu bài","Start lesson"],check:["Kiểm tra","Check"],cont:["Tiếp tục","Continue"],
right:["Chính xác!","Correct!"],wrong:["Chưa đúng","Not quite"],ans:["Đáp án: ","Answer: "],
mc:["Chọn đáp án đúng","Choose the right answer"],fill:["Điền vào chỗ trống","Fill in the blank"],ord:["Sắp xếp thứ tự","Put in order"],
pick:["Chọn đáp án bên dưới (hoặc bấm phím 1–4)","Pick an answer below (or press 1–4)"],
pickO:["Chạm các mục theo đúng thứ tự","Tap the items in the right order"],
fin:["Hoàn thành bài học!","Lesson complete!"],xpE:["XP nhận được","XP earned"],acc:["Chính xác lần đầu","First-try accuracy"],
again:["Học lại","Retry"],home:["Về trang chính","Back home"],
rev:["Ôn tập nhanh","Quick review"],revP:["8 câu ngẫu nhiên từ các Unit đã học","8 random questions from units you've studied"],revGo:["Ôn tập","Review"],
set:["Cài đặt","Settings"],lang:["Ngôn ngữ học","Study language"],langP:["Đổi bất cứ lúc nào; tiến độ giữ nguyên.","Change any time; progress is kept."],
src:["Nguồn tài liệu","Sources"],srcP:["Mọi bài học đều dựa trên các nguồn dưới đây.","Every lesson is based on these sources."],
srcU:["Nguồn: ","Sources: "],reset:["Xóa tiến độ","Reset progress"],resetQ:["Bấm lần nữa để xác nhận xóa","Tap again to confirm reset"],
sync:["Tiến độ được lưu vào tài khoản Claude của bạn.","Progress is saved to your Claude account."],
local:["Tiến độ được lưu trên trình duyệt này.","Progress is saved in this browser."],
soon:["Unit 10–15 tóm tắt bài viết của thầy Teddy Phan (group Làm Game Hiện Đại), đưa vào với sự cho phép của thầy. Unit 16–17 ôn phỏng vấn Game Designer theo danh sách câu hỏi của ITviec.","Units 10–15 summarise posts by Teddy Phan (Làm Game Hiện Đại group), included with his permission. Units 16–17 cover Game Designer interview prep based on ITviec's question list."],
nbDone:["Đã đọc xong, làm bài thôi!","Done reading, let's practice!"],
keep:["Tuyệt! Giữ chuỗi ngày học nhé.","Great! Keep your streak going."]
};
const KEY="gdlearn-v1";
let S={lang:"vi",xp:0,done:{},streak:{n:0,last:""}};
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s)S=Object.assign(S,s)}catch(e){}
const L=()=>S.lang==="en"?1:0;
const T=a=>Array.isArray(a)?a[L()]:a;
const u=k=>UI[k][L()];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};

function mascot(m){
 const mouth=m==="sad"?'<path d="M52 82q8-7 16 0" stroke="#4a0f1c" stroke-width="4" fill="none" stroke-linecap="round"/>':m==="wow"?'<ellipse cx="60" cy="80" rx="7" ry="8" fill="#4a0f1c"/>':'<path d="M49 76q11 12 22 0z" fill="#4a0f1c"/><path d="M54 81q6 4 12 0" fill="#ff8fa0"/>';
 return `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="112" rx="30" ry="5" fill="rgba(0,0,0,.15)"/><path d="M22 40 10 22l26 8zM98 40l12-18-26 8z" fill="#a51c34"/><circle cx="60" cy="62" r="44" fill="#e8475f"/><path d="M60 18a44 44 0 0 1 0 88 44 44 0 0 0 0-88z" fill="#c9304a"/><circle cx="34" cy="44" r="6" fill="#f26b80"/><circle cx="86" cy="92" r="5" fill="#b02840"/><circle cx="92" cy="50" r="3.5" fill="#b02840"/><ellipse cx="45" cy="60" rx="11" ry="12" fill="#fff"/><ellipse cx="75" cy="60" rx="11" ry="12" fill="#fff"/><circle cx="47" cy="62" r="6" fill="#2a0d16"/><circle cx="77" cy="62" r="6" fill="#2a0d16"/><circle cx="49" cy="59" r="2" fill="#fff"/><circle cx="79" cy="59" r="2" fill="#fff"/><ellipse cx="33" cy="76" rx="6" ry="3.5" fill="#ff8fa0" opacity=".8"/><ellipse cx="87" cy="76" rx="6" ry="3.5" fill="#ff8fa0" opacity=".8"/>${mouth}<path d="M44 104q-2 6 4 6h6v-4zM76 104q2 6-4 6h-6v-4z" fill="#a51c34"/></svg>`;
}
const ICON={
book:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
star:'<svg width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z"/></svg>',
cup:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/></svg>',
chk:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

/* ---------- persistence ---------- */
let db=null,uid=null,saveT=null;
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(db&&uid){clearTimeout(saveT);saveT=setTimeout(()=>{db.doc("data/users/"+uid+"/progress").set(JSON.parse(JSON.stringify(S))).catch(()=>{})},600)}
}
function merge(r){
 if(!r)return;
 S.xp=Math.max(S.xp||0,r.xp||0);
 for(const k in (r.done||{})){const a=S.done[k]||{},b=r.done[k];S.done[k]={notes:!!(a.notes||b.notes),best:Math.max(a.best||0,b.best||0),pass:!!(a.pass||b.pass)}}
 if(r.streak&&(r.streak.last||"")>(S.streak.last||""))S.streak=r.streak;
 if(r.lang&&!localStorage.getItem(KEY))S.lang=r.lang;
}
(async()=>{try{
 if(!window.claude?.use)return;
 const us=await window.claude.use("user");const d=await window.claude.use("db");
 if(!us||!d)return;uid=await us.id();if(!uid)return;db=d;
 const snap=await db.doc("data/users/"+uid+"/progress").get();
 if(snap.exists)merge(snap.data());
 save();renderHome();
}catch(e){db=null}})();

function bumpStreak(){
 const t=today();if(S.streak.last===t)return;
 const y=new Date();y.setDate(y.getDate()-1);
 const ys=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");
 S.streak={n:S.streak.last===ys?S.streak.n+1:1,last:t};
}

/* ---------- home ---------- */
function renderHome(){
 document.documentElement.lang=S.lang;
 for(const k of ["appT","heroT","heroP"])$(k).textContent=u(k).replace("{n}",UNITS.length);
 $("setB").setAttribute("aria-label",u("set"));
 $("heroM").innerHTML=mascot("happy");
 $("xp").textContent=S.xp;$("stk").textContent=S.streak.last===today()||isYesterday(S.streak.last)?S.streak.n:0;
 const passed=UNITS.filter(x=>S.done[x.id]?.pass).length;
 $("pbar").style.width=(passed/UNITS.length*100)+"%";
 $("pTxt").textContent=u("prog").replace("{a}",passed).replace("{b}",UNITS.length);
 const cur=UNITS.find(x=>!S.done[x.id]?.pass);
 $("home").innerHTML=UNITS.map((x,i)=>{
  const d=S.done[x.id]||{};const isCur=cur&&cur.id===x.id;
  const n=(cls,ic,lb,act)=>`<button class="node ${cls}" data-a="${act}" data-u="${i}"${cls==="todo"?"":` style="--nc:${x.c};--sh:color-mix(in srgb,${x.c} 70%,#000)"`}>${ic}<span class="lb">${esc(lb)}</span></button>`;
  const n1=n(d.notes?"":(isCur?"cur":""),d.notes?ICON.chk:ICON.book,u("read"),"nb");
  const n2=n(d.pass?"":(isCur&&d.notes?"cur":(d.notes||isCur?"":"todo")),d.pass?ICON.chk:ICON.star,u("lesson"),"ls");
  const n3=n(d.pass?"":"todo",ICON.cup,d.pass?(d.best+"%"):u("done"),"ls");
  return `<section class="unit"><div class="uh" style="background:${x.c}"><div><small>${u("unit")} ${i+1}</small><h3>${esc(T(x.title))}</h3><p>${esc(T(x.sub))}</p></div><button class="nbk" data-a="nb" data-u="${i}">${ICON.book.replace(/30/g,"18")}${u("nb")}</button></div><div class="path"><div class="ph">${n1}${n2}${n3}</div></div></section>`;
 }).join("")+`<div class="review"><span style="width:64px;flex:none">${mascot("wow")}</span><div style="flex:1"><h3>${u("rev")}</h3><p>${u("revP")}</p></div><button class="btn" data-a="rv">${u("revGo")}</button></div>
 <div class="review"><div style="flex:1"><p style="margin:0">${u("soon")}</p></div></div>`;
}
function isYesterday(s){const y=new Date();y.setDate(y.getDate()-1);return s===y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0")}

/* ---------- overlay helpers ---------- */
const ov=$("ov"),foot=$("foot");
function openOv(html){ov.innerHTML=html;ov.classList.add("on");ov.scrollTop=0;document.body.style.overflow="hidden"}
function closeOv(){ov.classList.remove("on");ov.innerHTML="";foot.style.display="none";document.body.style.overflow="";LS=null;renderHome()}
function docBlock(d,fill){
 const lines=d.l.map(l=>{let s=esc(T(l).replace(/^\d+\.\s/,""));if(s.includes("___"))s=s.replace("___",`<span class="blank${fill!=null?" f":""}" id="blank">${fill!=null?esc(fill):"&nbsp;"}</span>`);return `<li>${s}</li>`}).join("");
 return `<div class="doc"><div class="dh"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>${esc(d.n)}</span></div><ol>${lines}</ol></div>`;
}

/* ---------- notebook ---------- */
function openNotes(i){
 const x=UNITS[i];
 openOv(`<div class="mh" style="background:${x.c}"><div class="wrap">${ICON.book.replace(/30/g,"26")}<div><small>${u("nbT")}</small><b>${u("unit")} ${i+1}: ${esc(T(x.title))}</b></div><button class="x" data-a="close" aria-label="Close">×</button></div></div>
 <div class="wrap" style="--uc:${x.c};padding-bottom:40px"><div class="card" style="display:flex;gap:12px;align-items:center"><span style="width:56px;flex:none">${mascot("happy")}</span><span>${esc(T(x.intro))}</span></div>
 ${x.notes.map((n,k)=>`<div class="card"><div class="cardh"><h3>${k+1}. ${esc(T(n.h))}</h3><span class="tag">${esc(T(n.tag))}</span></div><p>${esc(T(n.p))}</p>${n.ex?docBlock(n.ex):""}${n.tip?`<div class="tip"><b>${S.lang==="en"?"Tip":"Mẹo"}:</b> ${esc(T(n.tip))}</div>`:""}</div>`).join("")}
 <p class="muted" style="margin-top:18px">${u("srcU")}${x.src.map(s=>SRC[s].u?`<a href="${SRC[s].u}" target="_blank" rel="noopener">${esc(SRC[s].t)}</a>`:esc(SRC[s].t)).join(" · ")}</p>
 <button class="btn" style="width:100%;margin-top:16px" data-a="nbdone" data-u="${i}">${u("nbDone")}</button></div>`);
}

/* ---------- lesson ---------- */
let LS=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function prep(q){
 const c=Object.assign({},q);
 if(q.t==="mc"||q.t==="fill"){const idx=shuffle(q.o.map((_,k)=>k));c.o=idx.map(k=>q.o[k]);c.a=idx.indexOf(q.a)}
 if(q.t==="order"){c.sh=shuffle(q.items.map((_,k)=>k))}
 return c;
}
function startLesson(i){
 let qs,color;
 if(i===-1){const pool=UNITS.filter(x=>S.done[x.id]?.notes||S.done[x.id]?.pass);const src=pool.length?pool:UNITS.slice(0,2);qs=shuffle(src.flatMap(x=>x.ex.map(e=>Object.assign({c:x.c},e)))).slice(0,8);color="#d92f4a"}
 else{qs=UNITS[i].ex.slice();color=UNITS[i].c}
 LS={u:i,c:color,q:qs.map(prep),total:qs.length,pos:0,first:0,seen:new Set(),sel:null,ord:[],state:"ask"};
 drawQ();
}
function drawQ(){
 const q=LS.q[LS.pos];const pct=Math.round(LS.seen.size/LS.total*100);
 const kind=q.t==="mc"?u("mc"):q.t==="fill"?u("fill"):u("ord");
 let body="";
 if(q.t==="fill")body=docBlock(q.doc,LS.sel!=null?T(q.o[LS.sel]):null);
 if(q.t==="order"){body=`<div class="slot" id="slot">${LS.ord.map((k,n)=>`<button class="chip" data-a="unord" data-k="${n}"><b>${n+1}.</b>${esc(T(q.items[k]))}</button>`).join("")}</div>`}
 let opts;
 if(q.t==="order")opts=`<p class="hint">${u("pickO")}</p><div class="opts one">${q.sh.map((k,n)=>`<button class="opt" data-a="ord" data-k="${k}" ${LS.ord.includes(k)||LS.state!=="ask"?"disabled":""}><kbd>${n+1}</kbd><span>${esc(T(q.items[k]))}</span></button>`).join("")}</div>`;
 else opts=`<p class="hint">${u("pick")}</p><div class="opts${q.o.some(o=>T(o).length>34)?" one":""}">${q.o.map((o,k)=>`<button class="opt${LS.sel===k?" sel":""}" data-a="pick" data-k="${k}" ${LS.state!=="ask"?"disabled":""}><kbd>${k+1}</kbd><span>${esc(T(o))}</span></button>`).join("")}</div>`;
 const mood=LS.state==="bad"?"sad":LS.state==="ok"?"wow":"happy";
 openOv(`<div class="wrap" style="padding-bottom:180px"><div class="lt"><button class="x" data-a="close" aria-label="Close">×</button><div class="lbar"><i style="width:${pct}%"></i></div></div>
 <span class="pill">${kind}</span>
 <div class="mas"><span class="${LS.state==="ask"?"":"pop"}" style="width:64px;flex:none">${mascot(mood)}</span><div class="bub">${esc(T(q.q))}</div></div>
 ${body}${opts}</div>`);
 drawFoot();
}
function ready(){const q=LS.q[LS.pos];return q.t==="order"?LS.ord.length===q.items.length:LS.sel!=null}
function drawFoot(){
 foot.style.display="block";foot.className="foot";
 if(LS.state==="ask"){foot.innerHTML=`<div class="wrap"><button class="btn" id="go" data-a="check" ${ready()?"":"disabled"}>${u("check")}</button></div>`;return}
 const q=LS.q[LS.pos];const ok=LS.state==="ok";foot.classList.add(ok?"ok":"bad");
 const ansTxt=q.t==="order"?q.items.map(T).join(" → "):T(q.o[q.a]);
 foot.innerHTML=`<div class="wrap"><div class="fb"><b>${ok?u("right"):u("wrong")}</b><span>${ok?"":"<strong>"+u("ans")+"</strong>"+esc(ansTxt)+"<br>"}${esc(T(q.e))}</span></div><button class="btn ${ok?"ok":"bad"}" id="go" data-a="next">${u("cont")}</button></div>`;
}
function check(){
 const q=LS.q[LS.pos];
 const ok=q.t==="order"?LS.ord.every((k,n)=>k===n):LS.sel===q.a;
 const key=q.q[0];
 if(!LS.seen.has(key)){if(ok)LS.first++}
 if(ok)LS.seen.add(key);else LS.q.push(Object.assign(prep(q),{retry:1}));
 if(!ok&&!LS.miss)LS.miss=new Set();if(!ok)LS.miss.add(key);
 LS.state=ok?"ok":"bad";drawQ();
 if(!ok)document.querySelector(".bub")?.classList.add("shk");
}
function next(){
 LS.pos++;LS.sel=null;LS.ord=[];LS.state="ask";
 if(LS.pos>=LS.q.length)return finish();
 drawQ();
}
function finish(){
 const firstOK=LS.total-(LS.miss?LS.miss.size:0);
 const acc=Math.round(firstOK/LS.total*100);
 const xp=LS.total*2+(acc===100?5:0);
 S.xp+=xp;bumpStreak();
 if(LS.u>=0){const id=UNITS[LS.u].id;const d=S.done[id]||{};S.done[id]={notes:!!d.notes,best:Math.max(d.best||0,acc),pass:true}}
 save();
 foot.className="foot";foot.innerHTML=`<div class="wrap"><button class="btn gh" data-a="again">${u("again")}</button><button class="btn" data-a="close">${u("home")}</button></div>`;
 ov.innerHTML=`<div class="wrap res"><span class="pop" style="display:inline-block">${mascot("wow")}</span><h2>${u("fin")}</h2><p>${u("keep")}</p><div class="tiles"><div class="tl"><small>${u("xpE")}</small><b>+${xp}</b></div><div class="tl"><small>${u("acc")}</small><b>${acc}%</b></div></div></div>`;
}

/* ---------- settings & sources ---------- */
let resetArm=false;
function openSet(){
 openOv(`<div class="mh" style="background:var(--red)"><div class="wrap"><div><b>${u("set")}</b></div><button class="x" data-a="close" aria-label="Close">×</button></div></div>
 <div class="wrap set" style="padding-bottom:40px">
 <div class="card"><label>${u("lang")}</label><p class="muted" style="margin-top:2px">${u("langP")}</p><div class="seg"><button id="lvi" data-a="lang" data-l="vi" aria-pressed="${S.lang==="vi"}">Tiếng Việt</button><button id="len" data-a="lang" data-l="en" aria-pressed="${S.lang==="en"}">English</button></div></div>
 <div class="card"><h3>${u("src")}</h3><p class="muted">${u("srcP")}</p><ul class="src">${Object.values(SRC).map(s=>`<li>${s.u?`<a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a>`:esc(s.t)}</li>`).join("")}</ul></div>
 <div class="card"><p class="muted" style="margin:0 0 12px">${db?u("sync"):u("local")}</p><button class="btn gh" id="rst" data-a="reset">${u("reset")}</button></div></div>`);
}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-a]");if(!b||b.disabled)return;
 const a=b.dataset.a,i=+b.dataset.u;
 if(a==="nb")openNotes(i);
 else if(a==="nbdone"){const id=UNITS[i].id;S.done[id]=Object.assign({},S.done[id]||{},{notes:true});save();startLesson(i)}
 else if(a==="ls")startLesson(i);
 else if(a==="rv")startLesson(-1);
 else if(a==="close")closeOv();
 else if(a==="pick"){LS.sel=+b.dataset.k;drawQ()}
 else if(a==="ord"){LS.ord.push(+b.dataset.k);drawQ()}
 else if(a==="unord"&&LS.state==="ask"){LS.ord.splice(+b.dataset.k,1);drawQ()}
 else if(a==="check"&&ready())check();
 else if(a==="next")next();
 else if(a==="again")startLesson(LS?.u??-1);
 else if(a==="lang"){S.lang=b.dataset.l;save();renderHome();openSet()}
 else if(a==="reset"){if(!resetArm){resetArm=true;b.textContent=u("resetQ");b.classList.add("bad");b.classList.remove("gh")}else{resetArm=false;S={lang:S.lang,xp:0,done:{},streak:{n:0,last:""}};save();closeOv()}}
});
$("setB").addEventListener("click",()=>{resetArm=false;openSet()});
document.addEventListener("keydown",e=>{
 if(!LS||!ov.classList.contains("on"))return;
 const q=LS.q[LS.pos];
 if(e.key==="Enter"){const g=$("go");if(g&&!g.disabled){e.preventDefault();g.click()}return}
 const n=parseInt(e.key,10);
 if(LS.state==="ask"&&n>=1){
  if(q&&q.t==="order"){const k=q.sh[n-1];if(k!=null&&!LS.ord.includes(k)){LS.ord.push(k);drawQ()}}
  else if(q&&n<=q.o.length){LS.sel=n-1;drawQ()}
 }
});
renderHome();
}
