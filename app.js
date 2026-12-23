const A=[
["Magic Stamp","แปะ Tattoo · 1 ticket","#2a9d5c",
"Prae,Chifa,Cartoon|Hoop,Emmy,Grape|Monet,Inkcha,Rose|Janry,Nisha,Nall|Wawa,Valentine,Palmmy|Praew,Arlee,Ploen|Blythe,Patt,Fame|Namphet,Niya,Neen",
"Sindy,Rose,Jew|Lookked,Grape,Punpon|Nana,Ginna,Khowjow|Mayji,Pancake,Nammonn|Berry,Else,Emma|L,Micha,Blythe|Mail,Mirin,Jingjing|Praifa,Luksorn,Khaimook",
"Mint,Ploen,Galeya|Marine,Proud,Mirin|Nammonn,Jingjing,Monet|Fame,Khowjow,Shenae|Yoghurt,Saonoi,Luksorn|Tara,Lingling,Lewlew|Khaimook,Jew,Janry|Kwan,Hongyok,Satangpound"],
["Sprinkle Party","แต่งขนมปังขิง · 4 tickets","#c9762b",
"Praew,Fame,Niya|Nammonn,Galeya,Patt|Marine,Mirin,Sindy|Wawa,Grape,Neen|Monet,Jew,Emmy|Khaimook,Inkcha,Pancake|Prae,Shenae,Nana|Praifa,Valentine,Ginna",
"Nana,Saonoi,Emma|Janry,Lingling,Chifa|Tara,Jingjing,Lewlew|Kwan,Nisha,Satangpound|Ginna,Cartoon,Nall|Arlee,Pancake,Ploen|Mayji,Rose,Else|Mint,Patt,Palmmy",
"Namphet,Else,Punpon|Blythe,Luksorn,Cartoon|Berry,Proud,Kwan|Lookked,Hongyok,Neen|Sindy,Hoop,Khowjow|Mail,Micha,Emma|L,Emmy,Saonoi|Yoghurt,Niya,Shenae"],
["Snowball Go","โยนบอลลงหลุม · 1 ticket","#2b8fd0",
"Inkcha,Hongyok,Nall|Mayji,Pancake,Ginna|Neen,Nisha,Satangpound|Berry,Jew,Lingling|Fame,Patt,Hoop|Cartoon,Saonoi,Yoghurt|Mirin,Punpon,Emmy|Khaimook,Luksorn,Shenae",
"Namphet,Micha,Nall|Marine,Praew,Lewlew|L,Chifa,Galeya|Mail,Lingling,Mint|Monet,Tara,Neen|Nammonn,Khowjow,Kwan|Niya,Proud,Palmmy|Hoop,Emmy,Hongyok",
"Nana,Praifa,Lewlew|Janry,Grape,Emma|Sindy,Ploen,Valentine|Prae,Rose,Marine|Kwan,Jingjing,Satangpound|Blythe,Else,Nammonn|Lookked,Ginna,Mint|Wawa,Arlee,Namphet"],
["Tap Tap Boom","กดปุ่มแข่งกัน · 1 ticket","#8a4fd3",
"Khaimook,Rose,L|Fame,Hongyok,Berry|Micha,Chifa,Luksorn|Blythe,Pancake,Namphet|Janry,Khowjow,Yoghurt|Marine,Else,Nall|Ginna,Emma,Lewlew|Nammonn,Palmmy,Sindy",
"Lookked,Mirin,Ploen|L,Arlee,Valentine|Prae,Saonoi,Praifa|Namphet,Luksorn,Neen|Mint,Proud,Wawa|Tara,Jingjing,Chifa|Yoghurt,Grape,Jew|Mail,Mayji,Punpon",
"Kwan,Lingling,Cartoon|Berry,Patt,Satangpound|Hoop,Inkcha,Else|Praew,Niya,Nall|Wawa,Praifa,Ploen|Monet,Pancake,Shenae|Sindy,Nisha,Galeya|Nana,Emmy,Lewlew"],
["Roll & Hop","ทอยลูกเต๋า · 1 ticket","#d6456f",
"Marine,Proud,Palmmy|Lookked,Else,Shenae|Kwan,Saonoi,Arlee|Mayji,Ploen,Emma|Nana,Luksorn,Niya|L,Lingling,Nisha|Praifa,Chifa,Jew|Berry,Hongyok,Wawa",
"Blythe,Ginna,Tara|Sindy,Cartoon,Hoop|Khaimook,Pancake,Emma|Praew,Niya,Nall|Yoghurt,Khowjow,Shenae|Monet,Jew,Valentine|Janry,Fame,Lewlew|Wawa,Mirin,Galeya",
"Prae,Emmy,Lookked|Tara,Micha,Hongyok|Mint,Rose,Satangpound|Nammonn,Arlee,Palmmy|Inkcha,Neen,Valentine|Namphet,Nisha,Mirin|Mail,Grape,Jingjing|Hoop,Patt,Punpon"],
["Hachi Cha","รอบละ 1 ชั่วโมง","#6d8f23",
"Kwan,Jew,Khowjow|Nana,Ploen,Emma|Hoop,Galeya,Prae|Praifa,Cartoon,Marine|Lookked,Rose,Lewlew|Mayji,Jingjing,Satangpound|Janry,Micha,Saonoi|Yoghurt,Lingling,Mint",
"Mint,Emmy,Punpon|Berry,Neen,Mail|Wawa,Nisha,Blythe|Marine,Inkcha,Shenae|Khaimook,Fame,Galeya|Prae,Saonoi,Praew|Sindy,Hongyok,L|Namphet,Pancake,Cartoon",
"Tara,Patt,Inkcha|Ginna,Khowjow,Valentine|Blythe,Niya,Luksorn|Mail,Else,Praifa|L,Mirin,Punpon|Praew,Arlee,Palmmy|Monet,Proud,Nall|Nammonn,Grape,Chifa"],
["Merchandise","รอบละ 1 ชั่วโมง","#7b6a5a",
"Sindy,Ploen,Lewlew|Namphet,Proud,Punpon|Emmy,Niya,Nall|Praew,Jingjing,Satangpound|Ginna,Else,Micha|Blythe,Mirin,Galeya|Monet,Grape,Lookked|Hoop,Nisha,Emma",
"Praifa,Patt,Jingjing|Nammonn,Rose,Proud|Kwan,Micha,Fame|Prae,Hongyok,Janry|Mail,Luksorn,Palmmy|Berry,Inkcha,Satangpound|Lookked,Arlee,Valentine|Tara,Khowjow,Shenae",
"Khaimook,Chifa,Monet|Mint,Saonoi,Neen|Cartoon,Lingling,Palmmy|L,Nana,Grape|Janry,Mayji,Galeya|Wawa,Jew,Patt|Marine,Yoghurt,Rose|Fame,Pancake,Valentine"],
["Snap & Smile","Photo Booth · 6 หรือ 10 tickets","#1c9c98",
"Lookked,Luksorn,Punpon|Wawa,Saonoi,Neen|Nana,Jingjing,Lewlew|L,Proud,Yoghurt|Prae,Arlee,Chifa|Kwan,Khowjow,Valentine|Sindy,Rose,Praew|Inkcha,Micha,Galeya",
"Cartoon,Hongyok,Mail|Monet,Else,Palmmy|Satangpound,Emmy,Mayji|Blythe,Khaimook,Arlee|Hoop,Ploen,Nana|Janry,Niya,Lingling|Marine,Patt,Nammonn|Yoghurt,Grape,Nisha",
"Mail,Nisha,Shenae|Namphet,Mayji,Praew|Khaimook,Pancake,Punpon|Tara,Jew,Micha|Ginna,Lingling,Nall|Fame,Inkcha,Prae|Praifa,Chifa,Emma|Berry,Mirin,Mint"]];
const D=["ศุกร์ 25","เสาร์ 26","อาทิตย์ 27"],S=[];
A.forEach((a,i)=>a.slice(3).forEach((s,d)=>s.split("|").forEach((r,n)=>r.split(",").forEach(m=>S.push({a:i,d,n,m})))));
const names=[...new Set(S.map(x=>x.m))].sort();
let f={d:[],a:[],m:[],v:["คน"]};
try{Object.assign(f,JSON.parse(localStorage.getItem("santy"))||{})}catch(e){}
const $=id=>document.getElementById(id),t=n=>`${10+n}:30–${11+n}:30`;
function chips(el,key,items){el.replaceChildren(...items.map(([v,l])=>{const b=document.createElement("button");b.textContent=l;b.dataset.v=v;b.onclick=()=>{f[key]=v==="all"?[]:key=="v"?[v]:f[key].includes(v)?f[key].filter(x=>x!==v):[...f[key],v];draw()};b.k=key;return b}))}
chips($("days"),"d",[["all","All"],...D.map((l,i)=>[i,l])]);
chips($("acts"),"a",[["all","All"],...A.map((a,i)=>[i,a[0]])]);
chips($("members"),"m",names.map(n=>[n,n]));
chips($("views"),"v",[["คน","แยกตามเมมเบอร์"],["เวลา","เรียงตามเวลา"]]);
const PRICE=250,COST=[1,4,1,1,1,0,0,6];
let Q={};try{Q=JSON.parse(localStorage.getItem("santy-qty"))||{}}catch(e){}
const key=x=>[x.a,x.d,x.n,x.m].join("-");
const qtyBox=x=>{if(!COST[x.a])return"";const k=key(x),q=Q[k]||{};return `<div class="qty"><label>จำนวนรอบ <input type="number" min="0" step="1" inputmode="numeric" data-k="${k}" value="${q.r||""}"></label>${x.a==7?`<select data-k="${k}" aria-label="แพ็ก ticket"><option value="6">6 tickets</option><option value="10"${q.p==10?" selected":""}>10 tickets</option></select>`:""}</div>`};
function sum(){
 const by={};let rounds=0,total=0;
 S.forEach(x=>{const q=Q[key(x)];if(!q||!q.r||!COST[x.a])return;const n=q.r*(x.a==7?q.p||6:COST[x.a]);rounds+=q.r;total+=n;by[x.m]=(by[x.m]||0)+n});
 const baht=n=>(n*PRICE).toLocaleString("en-US")+" บาท";
 $("total").textContent=`สรุป: ${rounds} รอบ · ${total} tickets · ${baht(total)}`;
 $("detail").innerHTML=Object.keys(by).sort().map(m=>`<li><b>${m}</b>: ${by[m]} tickets · ${baht(by[m])}</li>`).join("")||"<li>ยังไม่ได้ใส่จำนวนรอบ</li>";
}
$("out").addEventListener("input",e=>{const el=e.target,k=el.dataset.k;if(!k)return;const q=Q[k]||(Q[k]={});if(el.tagName=="SELECT")q.p=+el.value;else q.r=Math.max(0,Math.floor(+el.value)||0);try{localStorage.setItem("santy-qty",JSON.stringify(Q))}catch(e){}sum()});
$("reset").onclick=e=>{const b=e.target;if(!b.dataset.sure){b.dataset.sure=1;b.textContent="กดอีกครั้งเพื่อยืนยัน";return}delete b.dataset.sure;b.textContent="ล้างจำนวนรอบ";Q={};try{localStorage.removeItem("santy-qty")}catch(e){}draw()};
const li=(x,who,clash)=>`<li><time>${t(x.n)}</time><i style="background:${A[x.a][2]}"></i><div>${who?`<b>${x.m}</b> · `:""}<span class="act">${A[x.a][0]}</span><br><small>${A[x.a][1]}</small>${qtyBox(x)}${clash.length?`<br><span class="warn">ชนกับ ${clash.map(y=>y.m.toUpperCase()+" "+A[y.a][0]).join(", ")}</span>`:""}</div></li>`;
function draw(){
 document.querySelectorAll("button[data-v]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v==="all"?!f[b.k].length:f[b.k].some(v=>String(v)===b.dataset.v)));
 const L=S.filter(x=>(!f.d.length||f.d.includes(x.d))&&(!f.a.length||f.a.includes(x.a))&&(!f.m.length||f.m.includes(x.m))).sort((p,q)=>p.d-q.d||p.n-q.n||p.a-q.a);
 const others=x=>f.m.length?L.filter(y=>y!==x&&y.d===x.d&&y.n===x.n):[];
 const byDay=(list,who)=>D.map((d,i)=>{const r=list.filter(x=>x.d==i);return r.length?`<h3>${d} ธ.ค.</h3><ul>${r.map(x=>li(x,who,others(x))).join("")}</ul>`:""}).join("");
 let h;
 if(f.v[0]=="คน")h=names.map(n=>{const r=L.filter(x=>x.m==n);return r.length?`<section><h2>${n}</h2><small>${r.length} รอบ</small>${byDay(r)}</section>`:""}).join("");
 else h=D.map((d,i)=>{const r=L.filter(x=>x.d==i);return r.length?`<section><h2>${d} ธ.ค.</h2><ul>${r.map(x=>li(x,1,others(x))).join("")}</ul></section>`:""}).join("");
 $("out").innerHTML=h||"<section>ไม่พบรอบที่ตรงกับตัวกรอง ลองเอาวันหรือกิจกรรมออกบางรายการ</section>";
 sum();
 $("count").textContent=`พบ ${L.length} รายการ`+(f.m.length?` · เลือก ${f.m.length} คน`:"");
 try{localStorage.setItem("santy",JSON.stringify(f))}catch(e){}
}
$("q").oninput=e=>{const q=e.target.value.trim().toLowerCase();[...$("members").children].forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q))};
$("clear").onclick=()=>{f={d:[],a:[],m:[],v:f.v};$("q").value="";$("q").oninput({target:$("q")});draw()};
draw();
