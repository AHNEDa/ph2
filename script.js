// ═══════════════ DEFAULT DATA ═══════════════
const DP=[
  {id:1,name:'باراسيتامول 500',desc:'مسكن للألم وخافض للحرارة',price:15,oldPrice:20,cat:'pain',icon:'💊',offer:true,active:true,isNew:false,stock:null,imgUrl:''},
  {id:2,name:'فيتامين C 1000',desc:'لتقوية المناعة',price:85,oldPrice:100,cat:'vitamins',icon:'🍋',offer:true,active:true,isNew:false,stock:null,imgUrl:''},
  {id:3,name:'أوميغا 3',desc:'مكمل غذائي للقلب والمخ',price:120,oldPrice:150,cat:'vitamins',icon:'🐟',offer:true,active:true,isNew:true,stock:null,imgUrl:''},
  {id:4,name:'كريم نيفيا',desc:'ترطيب عميق للبشرة',price:65,oldPrice:null,cat:'skin',icon:'💙',offer:false,active:true,isNew:false,stock:8,imgUrl:''},
  {id:5,name:'غسول جونسون',desc:'للأطفال · لطيف على البشرة',price:55,oldPrice:70,cat:'baby',icon:'👶',offer:true,active:true,isNew:false,stock:null,imgUrl:''},
  {id:6,name:'بروفين 400',desc:'مضاد للالتهاب ومسكن',price:25,oldPrice:null,cat:'pain',icon:'💊',offer:false,active:true,isNew:false,stock:null,imgUrl:''},
  {id:7,name:'سيليف شراب',desc:'لعلاج البرد والكحة',price:40,oldPrice:50,cat:'cold',icon:'🤧',offer:true,active:true,isNew:false,stock:3,imgUrl:''},
  {id:8,name:'كريم بيودرما',desc:'عناية بالبشرة الحساسة',price:180,oldPrice:220,cat:'skin',icon:'✨',offer:true,active:true,isNew:true,stock:null,imgUrl:''},
  {id:9,name:'جلوكوميتر',desc:'جهاز قياس السكر في الدم',price:350,oldPrice:null,cat:'diabetes',icon:'🩺',offer:false,active:true,isNew:false,stock:null,imgUrl:''},
  {id:10,name:'زينك + C',desc:'فيتامين مشترك للمناعة',price:75,oldPrice:90,cat:'vitamins',icon:'🟡',offer:true,active:true,isNew:false,stock:null,imgUrl:''},
  {id:11,name:'كريم حفاضات',desc:'حماية بشرة الطفل',price:45,oldPrice:null,cat:'baby',icon:'🧴',offer:false,active:true,isNew:false,stock:null,imgUrl:''},
  {id:12,name:'أكتيفاست كولد',desc:'علاج شامل للبرد',price:35,oldPrice:45,cat:'cold',icon:'❄️',offer:true,active:true,isNew:false,stock:0,imgUrl:''},
];
const DO=[
  {id:1,title:'خصم 20%',desc:'على منتجات العناية بالبشرة',color:'c1',emoji:'✨',tag:'ينتهي قريباً'},
  {id:2,title:'توصيل مجاني',desc:'للطلبات فوق 200 جنيه',color:'c2',emoji:'🚴',tag:'الآن'},
  {id:3,title:'خصم 15%',desc:'المكملات الغذائية والفيتامينات',color:'c3',emoji:'💪',tag:'محدود'},
  {id:4,title:'اشتري 2 بـ1',desc:'منتجات العناية المختارة',color:'c4',emoji:'🎁',tag:'هذا الأسبوع'},
];
const CATS={all:'الكل',vitamins:'فيتامينات',pain:'مسكنات',skin:'عناية بشرة',baby:'أطفال',diabetes:'سكر وضغط',cold:'برد وأنفلونزا',offers:'العروض',other:'أخرى'};

// ═══════════════ STATE ═══════════════
let prods   = JSON.parse(localStorage.getItem('q_prods')||'null') || DP.map(p=>({...p}));
let offers  = JSON.parse(localStorage.getItem('q_offers')||'null') || DO.map(o=>({...o}));
let waNum   = localStorage.getItem('q_wa') || '201000000000';
let pwd     = localStorage.getItem('q_pwd') || 'admin123';
let orders  = JSON.parse(localStorage.getItem('q_orders')||'[]');
let ratings = JSON.parse(localStorage.getItem('q_ratings')||'{}');
let sold    = JSON.parse(localStorage.getItem('q_sold')||'{}');
let coupon  = JSON.parse(localStorage.getItem('q_coup')||'null');
let cart=[], catF='all', editId=null, tmpImg='', selSt=0, ratPid=null, applied=null;
let nextId  = Math.max(...prods.map(p=>p.id),0)+1;

const sv=()=>localStorage.setItem('q_prods',JSON.stringify(prods));
const so=()=>localStorage.setItem('q_offers',JSON.stringify(offers));
const sord=()=>localStorage.setItem('q_orders',JSON.stringify(orders));
const srat=()=>localStorage.setItem('q_ratings',JSON.stringify(ratings));
const ssold=()=>localStorage.setItem('q_sold',JSON.stringify(sold));
const scoup=()=>localStorage.setItem('q_coup',JSON.stringify(coupon));

// ═══════════════ VIEWS ═══════════════
function showStore(){
  document.getElementById('sv').style.display='';
  document.getElementById('lv').style.display='none';
  document.getElementById('av').style.display='none';
  renderAll();
}
function showLogin(){
  document.getElementById('sv').style.display='none';
  document.getElementById('lv').style.display='flex';
  document.getElementById('av').style.display='none';
  document.getElementById('pi').value='';
  document.getElementById('lerr').textContent='';
}
function showAdmin(){
  document.getElementById('sv').style.display='none';
  document.getElementById('lv').style.display='none';
  document.getElementById('av').style.display='';
  renderAdmin();
}
function goAdm(){ showLogin(); }
function doLogout(){ showLogin(); }
function doLogin(){
  if(document.getElementById('pi').value===pwd) showAdmin();
  else document.getElementById('lerr').textContent='كلمة المرور غير صحيحة ❌';
}

// ═══════════════ STORE RENDER ═══════════════
function renderAll(){
  renderTicker(); renderOffers(); renderBestSellers();
  filterCat(catF); checkDod();
}

function prodImgHTML(p,big=false){
  const sz=big?'42px':'100%';
  if(p.imgUrl) return `<img src="${p.imgUrl}" alt="" style="width:${big?sz:'100%'};height:${big?sz:'100%'};object-fit:cover${big?';border-radius:8px':''}">`;
  return `<span style="font-size:${big?'20px':'42px'}">${p.icon||'💊'}</span>`;
}

function starsHTML(pid){
  const r=ratings[pid]||{sum:0,cnt:0};
  const avg=r.cnt?Math.round(r.sum/r.cnt):0;
  const stars=[1,2,3,4,5].map(i=>`<span class="s ${i<=avg?'':'e'}">★</span>`).join('');
  return `<div class="rat-s" onclick="openRating(${pid})" title="قيّم المنتج">${stars}<span class="rat-cnt">(${r.cnt})</span></div>`;
}

function renderProdCard(p){
  const outOfStock = p.stock===0;
  const disc = p.oldPrice&&p.price<p.oldPrice ? Math.round((p.oldPrice-p.price)/p.oldPrice*100) : null;
  return `<div class="prod">
    <div class="prod-img" onclick="openRating(${p.id})">
      ${prodImgHTML(p)}
      ${disc?`<span class="db">-${disc}%</span>`:''}
      ${p.isNew?'<span class="new-b">جديد</span>':''}
      ${outOfStock?'<div class="out-b"><span>نفذ من المخزن</span></div>':''}
    </div>
    <div class="prod-info">
      <div class="pnm">${p.name}</div>
      <div class="pds">${p.desc||''}</div>
      ${starsHTML(p.id)}
      <div class="ppr">
        <span class="pn">${p.price} ج</span>
        ${p.oldPrice?`<span class="po">${p.oldPrice} ج</span>`:''}
      </div>
      <div class="prod-btns">
        <button class="ab" id="ab${p.id}" onclick="addToCart(${p.id})" ${outOfStock?'disabled':''}>
          ${outOfStock?'نفذ':'+ أضف للسلة'}
        </button>
        <button class="share-b" onclick="shareProd(${p.id})" title="مشاركة">🔗</button>
      </div>
    </div>
  </div>`;
}

function filterCat(cat,el){
  catF=cat;
  document.querySelectorAll('.cat').forEach(c=>c.classList.remove('on'));
  if(el) el.classList.add('on');
  let list=prods.filter(p=>p.active);
  if(cat==='offers') list=list.filter(p=>p.offer);
  else if(cat!=='all') list=list.filter(p=>p.cat===cat);
  const T={all:'جميع المنتجات',offers:'عروض وخصومات',vitamins:'الفيتامينات',pain:'المسكنات',skin:'العناية بالبشرة',baby:'منتجات الأطفال',diabetes:'سكر وضغط',cold:'برد وأنفلونزا',other:'منتجات أخرى'};
  document.getElementById('ptitle').textContent=T[cat]||'المنتجات';
  const g=document.getElementById('pgrid');
  if(!list.length){g.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--mu);font-size:13px">لا توجد منتجات في هذا القسم 🔍</div>';return;}
  g.innerHTML=list.map(renderProdCard).join('');
}

function navF(cat,el){
  document.querySelectorAll('.nav ul li a').forEach(a=>a.classList.remove('on'));
  el.classList.add('on'); filterCat(cat);
}

function renderOffers(){
  document.getElementById('off-grid').innerHTML=offers.map(o=>`
    <div class="oc ${o.color}"><h3>${o.title}</h3><p>${o.desc}</p><span class="ot">${o.tag}</span><span class="oe">${o.emoji}</span></div>
  `).join('');
}

function renderTicker(){
  const t=offers.map(o=>`<span>${o.title}: ${o.desc}</span>`);
  const all=[...t,...t];
  document.getElementById('ticker').innerHTML=all.join('');
}

function renderBestSellers(){
  const top=Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([id])=>prods.find(p=>p.id==id)).filter(Boolean);
  const sec=document.getElementById('bs-sec');
  if(!top.length){sec.style.display='none';return;}
  sec.style.display='';
  document.getElementById('bs-grid').innerHTML=top.map(renderProdCard).join('');
}

// ═══════════════ CART ═══════════════
function openCart(){document.getElementById('drw').classList.add('on');document.getElementById('ov').classList.add('on');renderCart();}
function closeCart(){document.getElementById('drw').classList.remove('on');document.getElementById('ov').classList.remove('on');}

function addToCart(id){
  const p=prods.find(x=>x.id===id);
  if(!p||p.stock===0) return;
  const ex=cart.find(x=>x.id===id);
  if(ex){ if(p.stock!==null&&ex.qty>=p.stock){toast('⚠️ وصلت للحد الأقصى المتاح');return;} ex.qty++; }
  else cart.push({...p,qty:1});
  updateCnt(); toast(`✓ تم إضافة ${p.name}`,'#2E7D32');
  const b=document.getElementById('ab'+id);
  if(b){b.textContent='✓ تم';b.classList.add('done');setTimeout(()=>{b.textContent='+ أضف للسلة';b.classList.remove('done');},1300);}
  applied=null;
  document.getElementById('coup-in')&&(document.getElementById('coup-in').value='');
  document.getElementById('coup-msg')&&(document.getElementById('coup-msg').textContent='');
}

function removeFromCart(id){cart=cart.filter(x=>x.id!==id);applied=null;updateCnt();renderCart();}
function chgQty(id,d){
  const i=cart.find(x=>x.id===id);
  if(!i)return;
  const p=prods.find(x=>x.id===id);
  const nq=i.qty+d;
  if(nq<1){removeFromCart(id);return;}
  if(p&&p.stock!==null&&nq>p.stock){toast('⚠️ الكمية المتاحة '+p.stock);return;}
  i.qty=nq; applied=null; updateCnt(); renderCart();
}

function updateCnt(){document.getElementById('ccnt').textContent=cart.reduce((s,x)=>s+x.qty,0);}

function renderCart(){
  const body=document.getElementById('cart-body');
  const ft=document.getElementById('cart-ft');
  if(!cart.length){body.innerHTML='<div class="ec">🛒<br>السلة فارغة</div>';ft.style.display='none';return;}
  ft.style.display='';
  body.innerHTML=cart.map(x=>`
    <div class="ci">
      <div class="cii">${x.imgUrl?`<img src="${x.imgUrl}" alt="">`:`<span style="font-size:18px">${x.icon||'💊'}</span>`}</div>
      <div style="flex:1">
        <div class="cnm">${x.name}</div>
        <div class="cpr">${x.price*x.qty} جنيه</div>
        <div class="qty-ctrl">
          <button class="qb" onclick="chgQty(${x.id},-1)">−</button>
          <span class="qn">${x.qty}</span>
          <button class="qb" onclick="chgQty(${x.id},1)">+</button>
        </div>
      </div>
      <button class="crm" onclick="removeFromCart(${x.id})">✕</button>
    </div>
  `).join('');
  const sub=cart.reduce((s,x)=>s+x.price*x.qty,0);
  let disc=0;
  if(applied){disc=Math.round(sub*applied.discount/100);document.getElementById('disc-row').style.display='flex';document.getElementById('disc-val').textContent='-'+disc+' ج';}
  else document.getElementById('disc-row').style.display='none';
  document.getElementById('c-tot').textContent=(sub-disc)+' جنيه';
}

function applyCoupon(){
  if(!coupon){document.getElementById('coup-msg').textContent='لا يوجد كوبون نشط حالياً';document.getElementById('coup-msg').className='coup-msg err';return;}
  const v=document.getElementById('coup-in').value.trim().toUpperCase();
  if(v===coupon.code.toUpperCase()){
    applied={...coupon};
    document.getElementById('coup-msg').textContent=`✓ تم تطبيق خصم ${coupon.discount}%`;
    document.getElementById('coup-msg').className='coup-msg ok';
    renderCart();
  }else{
    document.getElementById('coup-msg').textContent='كود الخصم غير صحيح ❌';
    document.getElementById('coup-msg').className='coup-msg err';
  }
}

function sendWA(){
  if(!cart.length) return;
  const sub=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const disc=applied?Math.round(sub*applied.discount/100):0;
  const final=sub-disc;
  const lines=cart.map(x=>`${x.icon||'💊'} ${x.name} × ${x.qty} = ${x.price*x.qty} ج`).join('\n');
  let msg=`طلب جديد من صيدلية القفال 🏥\n${'─'.repeat(26)}\n${lines}\n${'─'.repeat(26)}\nالإجمالي: ${sub} جنيه`;
  if(disc>0) msg+=`\nخصم كوبون (${applied.code}): -${disc} ج\nالإجمالي بعد الخصم: ${final} ج`;
  msg+=`\n${'─'.repeat(26)}\nرجاء تأكيد عنوان التوصيل 🚴`;
  const ord={id:Date.now(),items:cart.map(x=>({...x})),total:final,sub,disc,coup:applied?.code||null,time:new Date().toLocaleString('ar-EG')};
  orders.unshift(ord);
  if(orders.length>200) orders=orders.slice(0,200);
  cart.forEach(x=>{sold[x.id]=(sold[x.id]||0)+x.qty;});
  sord(); ssold();
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`,'_blank');
  cart=[]; applied=null; updateCnt(); closeCart();
  toast('تم إرسال الطلب عبر واتساب ✓','#25D366');
  renderBestSellers();
}

function openWA(){window.open(`https://wa.me/${waNum}`,'_blank');}

// ═══════════════ SEARCH ═══════════════
function doSearch(val){
  const el=document.getElementById('sres');
  if(!val.trim()){hideSD();return;}
  const r=prods.filter(p=>p.active&&(p.name.includes(val)||p.desc.includes(val)));
  if(!r.length){el.innerHTML='<div style="padding:9px 12px;font-size:11px;color:var(--mu)">لا توجد نتائج</div>';el.classList.add('on');return;}
  el.innerHTML=r.slice(0,6).map(p=>`
    <div class="sri" onclick="addToCart(${p.id});hideSD();document.getElementById('si').value=''">
      <span style="font-size:18px;width:26px;text-align:center">${p.icon||'💊'}</span>
      <div style="flex:1"><div style="font-size:11px;font-weight:900">${p.name}</div><div style="font-size:10px;color:var(--mu)">${p.desc}</div></div>
      <span class="srip">${p.price} ج</span>
    </div>
  `).join('');
  el.classList.add('on');
}
function showSD(){if(document.getElementById('si').value.trim()) document.getElementById('sres').classList.add('on');}
function hideSD(){document.getElementById('sres').classList.remove('on');}

// ═══════════════ SHARE ═══════════════
function shareProd(id){
  const p=prods.find(x=>x.id===id);
  if(!p) return;
  const msg=`${p.icon||'💊'} *${p.name}*\n${p.desc||''}\n💰 السعر: ${p.price} جنيه${p.oldPrice?` (كان ${p.oldPrice} ج)`:''}\n\nمتوفر في صيدلية القفال 🏥\n📞 03 4406855 · 24 ساعة`;
  if(navigator.share){navigator.share({title:p.name,text:msg}).catch(()=>{});}
  else{window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');}
}

// ═══════════════ RATINGS ═══════════════
function openRating(id){
  const p=prods.find(x=>x.id===id);
  if(!p) return;
  ratPid=id; selSt=0;
  document.getElementById('rpop-nm').textContent=p.name;
  document.querySelectorAll('.star-sel span').forEach(s=>s.classList.remove('on'));
  document.getElementById('rpop').classList.add('on');
}
function closeRating(){document.getElementById('rpop').classList.remove('on');}
function selStar(n){
  selSt=n;
  document.querySelectorAll('.star-sel span').forEach((s,i)=>s.classList.toggle('on',i<n));
}
function submitRating(){
  if(!selSt||!ratPid){closeRating();return;}
  if(!ratings[ratPid]) ratings[ratPid]={sum:0,cnt:0};
  ratings[ratPid].sum+=selSt; ratings[ratPid].cnt+=1;
  srat(); closeRating();
  filterCat(catF);
  renderBestSellers();
  toast('شكراً على تقييمك ⭐','#F57F17');
}

// ═══════════════ DEAL OF DAY ═══════════════
function checkDod(){
  const today=new Date().toDateString();
  if(localStorage.getItem('q_dod')===today) return;
  const o=offers[0];
  if(!o) return;
  document.getElementById('dod-title').textContent=o.title+' '+o.emoji;
  document.getElementById('dod-desc').textContent=o.desc;
  document.getElementById('dod-pop').classList.add('on');
}
function closeDod(){
  document.getElementById('dod-pop').classList.remove('on');
  localStorage.setItem('q_dod',new Date().toDateString());
}

// ═══════════════ TOAST ═══════════════
let tTimer;
function toast(msg,bg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.style.background=bg||'var(--bd)'; t.style.display='block';
  clearTimeout(tTimer); tTimer=setTimeout(()=>t.style.display='none',2400);
}

// ═══════════════ ADMIN ═══════════════
function renderAdmin(){
  showTab('stats'); renderStats(); renderProdsTable(); renderOffersEdit(); renderOrders();
  document.getElementById('wa-inp').value=waNum;
  if(coupon) document.getElementById('coup-cur').textContent=`الكوبون الحالي: ${coupon.code} - خصم ${coupon.discount}%`;
}

function showTab(name,el){
  ['stats','products','offers','orders','settings'].forEach(t=>document.getElementById('tab-'+t).style.display=t===name?'':'none');
  document.querySelectorAll('.at').forEach(t=>t.classList.remove('on'));
  if(el) el.classList.add('on');
  else document.querySelectorAll('.at')[['stats','products','offers','orders','settings'].indexOf(name)].classList.add('on');
}

function renderStats(){
  const total=orders.reduce((s,o)=>s+o.total,0);
  const today=new Date().toDateString();
  const todayOrd=orders.filter(o=>new Date(o.id).toDateString()===today).length;
  const active=prods.filter(p=>p.active).length;
  document.getElementById('stats-g').innerHTML=`
    <div class="stat-c"><div class="stat-n">${orders.length}</div><div class="stat-l">إجمالي الطلبات</div></div>
    <div class="stat-c"><div class="stat-n">${total}</div><div class="stat-l">إجمالي المبيعات (ج)</div></div>
    <div class="stat-c"><div class="stat-n">${todayOrd}</div><div class="stat-l">طلبات اليوم</div></div>
    <div class="stat-c"><div class="stat-n">${active}</div><div class="stat-l">منتجات نشطة</div></div>
  `;
  const top=Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,5);
  document.getElementById('top-prods').innerHTML=top.map(([id,cnt])=>{
    const p=prods.find(x=>x.id==id);
    if(!p) return '';
    return `<tr><td>${p.icon||'💊'} ${p.name}</td><td>${CATS[p.cat]||p.cat}</td><td><strong>${cnt}</strong> مرة</td></tr>`;
  }).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--mu);padding:16px">لا توجد بيانات مبيعات بعد</td></tr>';
}

function renderProdsTable(){
  document.getElementById('ptbody').innerHTML=prods.map(p=>{
    const disc=p.oldPrice&&p.price<p.oldPrice?Math.round((p.oldPrice-p.price)/p.oldPrice*100):null;
    const stockTxt=p.stock===null?'غير محدود':p.stock===0?'<span class="tbdg r">نفذ</span>':`${p.stock} قطعة`;
    return `<tr>
      <td><div class="pt">${p.imgUrl?`<img src="${p.imgUrl}" alt="">`:p.icon||'💊'}</div></td>
      <td><strong>${p.name}</strong>${p.isNew?'<span class="tbdg b" style="margin-right:5px">جديد</span>':''}<br><span style="font-size:10px;color:var(--mu)">${p.desc||''}</span></td>
      <td>${CATS[p.cat]||p.cat}</td>
      <td>${p.price} ج${disc?`<br><span style="font-size:10px;color:var(--acc)">خصم ${disc}%</span>`:''}</td>
      <td>${stockTxt}</td>
      <td>${p.offer?'<span class="tbdg g">عرض</span>':'<span class="tbdg r">لا</span>'}</td>
      <td>${p.active?'<span class="tbdg g">نشط</span>':'<span class="tbdg r">مخفي</span>'}</td>
      <td style="white-space:nowrap">
        <button class="abtn pr" style="padding:5px 9px;font-size:10px;margin-left:4px" onclick="editProd(${p.id})">✏️ تعديل</button>
        <button class="abtn dn" style="padding:5px 9px;font-size:10px" onclick="delProd(${p.id})">🗑️</button>
      </td>
    </tr>`;
  }).join('');
}

// IMAGE UPLOAD
let tmpImgData='';
function handleImgUpload(inp){
  const file=inp.files[0];
  if(!file) return;
  if(file.size>2*1024*1024){toast('الصورة كبيرة جداً (الحد 2MB)','var(--red)');return;}
  const reader=new FileReader();
  reader.onload=e=>{
    tmpImgData=e.target.result;
    const prev=document.getElementById('fprev');
    prev.innerHTML=`<img src="${tmpImgData}" alt="" style="width:100%;height:100%;object-fit:cover">`;
  };
  reader.readAsDataURL(file);
}
function clearImg(){
  tmpImgData='';
  document.getElementById('fprev').innerHTML=document.getElementById('fic').value||'💊';
  document.getElementById('fimg-inp').value='';
}

function openAddForm(){
  editId=null; tmpImgData='';
  document.getElementById('ftitle').textContent='إضافة منتج جديد';
  ['fn','fd','fic'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('fc').value='pain';
  document.getElementById('fp').value='';
  document.getElementById('fop').value='';
  document.getElementById('fst').value='';
  document.getElementById('fic').value='💊';
  document.getElementById('fo').checked=false;
  document.getElementById('fa2').checked=true;
  document.getElementById('fnw').checked=false;
  document.getElementById('fprev').innerHTML='💊';
  document.getElementById('fimg-inp').value='';
  document.getElementById('pform').style.display='';
  document.getElementById('pform').scrollIntoView({behavior:'smooth',block:'start'});
}

function editProd(id){
  const p=prods.find(x=>x.id===id);
  if(!p) return;
  editId=id; tmpImgData=p.imgUrl||'';
  document.getElementById('ftitle').textContent='تعديل المنتج';
  document.getElementById('fn').value=p.name;
  document.getElementById('fc').value=p.cat;
  document.getElementById('fp').value=p.price;
  document.getElementById('fop').value=p.oldPrice||'';
  document.getElementById('fst').value=p.stock===null?'':p.stock;
  document.getElementById('fd').value=p.desc||'';
  document.getElementById('fic').value=p.icon||'💊';
  document.getElementById('fo').checked=!!p.offer;
  document.getElementById('fa2').checked=p.active!==false;
  document.getElementById('fnw').checked=!!p.isNew;
  document.getElementById('fimg-inp').value='';
  const prev=document.getElementById('fprev');
  prev.innerHTML=p.imgUrl?`<img src="${p.imgUrl}" alt="" style="width:100%;height:100%;object-fit:cover">`:(p.icon||'💊');
  document.getElementById('pform').style.display='';
  document.getElementById('pform').scrollIntoView({behavior:'smooth',block:'start'});
}

function saveProd(){
  const name=document.getElementById('fn').value.trim();
  const price=parseFloat(document.getElementById('fp').value);
  if(!name){toast('اكتب اسم المنتج','var(--red)');return;}
  if(!price||price<0){toast('اكتب سعر صحيح','var(--red)');return;}
  const stV=document.getElementById('fst').value;
  const stock=stV===''?null:parseInt(stV);
  const op=parseFloat(document.getElementById('fop').value)||null;
  const icon=document.getElementById('fic').value||'💊';
  const prod={
    id:editId||nextId++,
    name, price, oldPrice:op,
    cat:document.getElementById('fc').value,
    desc:document.getElementById('fd').value.trim(),
    icon, stock,
    imgUrl:tmpImgData||'',
    offer:document.getElementById('fo').checked,
    active:document.getElementById('fa2').checked,
    isNew:document.getElementById('fnw').checked,
  };
  if(editId){const i=prods.findIndex(x=>x.id===editId);if(i>=0)prods[i]=prod;}
  else prods.push(prod);
  sv(); closeForm(); renderProdsTable(); renderAdmin();
  toast('✓ تم حفظ المنتج','#2E7D32');
}

function delProd(id){
  if(!confirm('هتحذف المنتج ده؟')) return;
  prods=prods.filter(x=>x.id!==id); sv(); renderProdsTable();
  toast('تم الحذف','var(--red)');
}

function closeForm(){document.getElementById('pform').style.display='none';editId=null;tmpImgData='';}

// OFFERS ADMIN
function renderOffersEdit(){
  document.getElementById('oeg').innerHTML=offers.map(o=>`
    <div class="oec ${o.color}">
      <div><div class="oel">العنوان</div><input id="ot${o.id}" value="${o.title}"></div>
      <div><div class="oel">الوصف</div><input id="od${o.id}" value="${o.desc}"></div>
      <div><div class="oel">التاج</div><input id="og${o.id}" value="${o.tag}"></div>
      <div><div class="oel">إيموجي</div><input id="oe${o.id}" value="${o.emoji}" maxlength="4"></div>
      <button class="osb" onclick="saveOffer(${o.id})">💾 حفظ</button>
    </div>
  `).join('');
}

function saveOffer(id){
  const o=offers.find(x=>x.id===id);
  if(!o) return;
  o.title=document.getElementById('ot'+id).value;
  o.desc=document.getElementById('od'+id).value;
  o.tag=document.getElementById('og'+id).value;
  o.emoji=document.getElementById('oe'+id).value;
  so(); renderOffers(); renderTicker();
  toast('✓ تم حفظ البنر','#2E7D32');
}

// ORDERS
function renderOrders(){
  const el=document.getElementById('orders-list');
  if(!orders.length){el.innerHTML='<div style="text-align:center;padding:36px;color:var(--mu);font-size:13px">لا توجد طلبات بعد 📋</div>';return;}
  el.innerHTML=orders.map(o=>`
    <div class="ord-item">
      <div class="ord-hd">
        <span class="ord-id">طلب #${String(o.id).slice(-6)}</span>
        <span class="ord-time">${o.time}</span>
        <span class="ord-tot">${o.total} ج</span>
      </div>
      <div class="ord-prods">${o.items.map(x=>`${x.icon||'💊'} ${x.name} × ${x.qty}`).join(' · ')}</div>
      ${o.coup?`<div class="ord-coup">🎟️ كوبون: ${o.coup} (-${o.disc} ج)</div>`:''}
    </div>
  `).join('');
}

function clearOrders(){
  if(!confirm('هتمسح كل سجل الطلبات؟')) return;
  orders=[]; sord(); renderOrders(); renderStats();
  toast('تم مسح سجل الطلبات','var(--red)');
}

// SETTINGS
function saveWA(){
  const v=document.getElementById('wa-inp').value.trim();
  if(!v){toast('أدخل رقم الواتساب','var(--red)');return;}
  waNum=v; localStorage.setItem('q_wa',v);
  toast('✓ تم حفظ رقم الواتساب','#2E7D32');
}

function saveCoupon(){
  const code=document.getElementById('coup-code').value.trim().toUpperCase();
  const disc=parseInt(document.getElementById('coup-disc').value);
  if(!code){toast('اكتب كود الخصم','var(--red)');return;}
  if(!disc||disc<1||disc>100){toast('أدخل نسبة خصم صحيحة (1-100)','var(--red)');return;}
  coupon={code,discount:disc}; scoup();
  document.getElementById('coup-cur').textContent=`الكوبون الحالي: ${code} - خصم ${disc}%`;
  toast('✓ تم حفظ الكوبون','#2E7D32');
}

function chgPass(){
  const np=document.getElementById('np').value;
  const cp=document.getElementById('cp').value;
  if(!np){toast('أدخل كلمة المرور','var(--red)');return;}
  if(np!==cp){toast('كلمتا المرور غير متطابقتين','var(--red)');return;}
  if(np.length<4){toast('كلمة المرور قصيرة جداً','var(--red)');return;}
  pwd=np; localStorage.setItem('q_pwd',np);
  document.getElementById('np').value=''; document.getElementById('cp').value='';
  toast('✓ تم تغيير كلمة المرور','#2E7D32');
}

function resetAll(){
  if(!confirm('هتمسح كل البيانات وترجع للإعدادات الافتراضية؟')) return;
  ['q_prods','q_offers','q_wa','q_pwd','q_orders','q_ratings','q_sold','q_coup','q_dod'].forEach(k=>localStorage.removeItem(k));
  prods=DP.map(p=>({...p})); offers=DO.map(o=>({...o}));
  waNum='201000000000'; pwd='admin123'; orders=[]; ratings={}; sold={}; coupon=null;
  nextId=Math.max(...prods.map(p=>p.id),0)+1;
  renderAdmin(); toast('✓ تمت إعادة الضبط','var(--red)');
}

// ─── INIT ───
showStore();