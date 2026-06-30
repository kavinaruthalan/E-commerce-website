// ═══════════════ DATA ═══════════════
const CATEGORIES=[
  {id:'electronics',name:'Electronics',icon:'💻'},
  {id:'fashion',name:'Fashion',icon:'👗'},
  {id:'home',name:'Home',icon:'🏠'},
  {id:'beauty',name:'Beauty',icon:'💄'},
  {id:'sports',name:'Sports',icon:'⚽'},
  {id:'books',name:'Books',icon:'📚'},
];

const PRODUCTS=[
  {id:1,name:'AirPods Pro Max',cat:'electronics',price:28999,oldPrice:34999,emoji:'🎧',rating:4.8,reviews:1240,stock:15,badge:'sale',tags:['wireless','audio'],desc:'Premium noise-cancelling headphones with spatial audio, adaptive transparency, and up to 20 hours of battery life.',features:['Active Noise Cancellation','Spatial Audio','USB-C Charging','Up to 20hr battery','Memory foam cushions'],sizes:['Silver','Space Gray','Midnight Blue'],isNew:false},
  {id:2,name:'Smart Watch Series X',cat:'electronics',price:24999,oldPrice:null,emoji:'⌚',rating:4.7,reviews:890,stock:8,badge:'new',tags:['wearable','fitness'],desc:'Advanced health monitoring with ECG, blood oxygen tracking, and always-on retina display.',features:['ECG monitoring','Blood oxygen sensor','Always-on display','5 ATM water resistant','7-day battery'],sizes:['40mm','44mm','48mm'],isNew:true},
  {id:3,name:'Silk Evening Gown',cat:'fashion',price:8499,oldPrice:12999,emoji:'👗',rating:4.6,reviews:342,stock:3,badge:'sale',tags:['formal','luxury'],desc:'Handcrafted pure silk evening gown with intricate embroidery and a flattering A-line silhouette.',features:['100% Pure Silk','Hand embroidered','Dry clean only','Lined interior','Made in India'],sizes:['XS','S','M','L','XL'],isNew:false},
  {id:4,name:'Himalayan Cashmere Shawl',cat:'fashion',price:4999,oldPrice:null,emoji:'🧣',rating:4.9,reviews:567,stock:20,badge:null,tags:['winter','luxury'],desc:'Ultra-soft Grade A Himalayan cashmere shawl, naturally dyed in earthy tones.',features:['Grade A Cashmere','Natural dyes','Machine washable','200x70cm','Gift-wrapped'],sizes:['One Size'],isNew:true},
  {id:5,name:'Aromatherapy Diffuser Set',cat:'home',price:2999,oldPrice:3999,emoji:'🕯️',rating:4.5,reviews:234,stock:45,badge:'sale',tags:['wellness','home decor'],desc:'Ultrasonic aromatherapy diffuser with 10 premium essential oils for a calming ambiance.',features:['Ultrasonic technology','10 essential oils','7 LED color modes','Auto shutoff','500ml capacity'],sizes:['White','Black','Bamboo'],isNew:false},
  {id:6,name:'Artisan Coffee Maker',cat:'home',price:12999,oldPrice:null,emoji:'☕',rating:4.8,reviews:778,stock:12,badge:'new',tags:['kitchen','premium'],desc:'Pour-over style coffee maker with temperature control, built-in grinder, and bloom technology.',features:['Built-in grinder','Temperature control','Bloom technology','1.2L capacity','Stainless steel'],sizes:['Black','Silver'],isNew:true},
  {id:7,name:'Vitamin C Serum',cat:'beauty',price:1299,oldPrice:1899,emoji:'✨',rating:4.7,reviews:2103,stock:100,badge:'sale',tags:['skincare','anti-aging'],desc:'20% Vitamin C + E + Ferulic Acid brightening serum for radiant, even-toned skin.',features:['20% Vitamin C','Hyaluronic Acid','Cruelty free','Dermatologist tested','30ml bottle'],sizes:['30ml','50ml'],isNew:false},
  {id:8,name:'Jade Roller Kit',cat:'beauty',price:899,oldPrice:null,emoji:'💆',rating:4.4,reviews:456,stock:60,badge:null,tags:['skincare','wellness'],desc:'Authentic jade roller and gua sha tool for lymphatic drainage and radiant complexion.',features:['Genuine jade stone','Dual rollers','Gua sha included','Gift box packaging','Velvet pouch'],sizes:['Green Jade','Rose Quartz'],isNew:true},
  {id:9,name:'Yoga Mat Pro',cat:'sports',price:3499,oldPrice:4999,emoji:'🧘',rating:4.6,reviews:891,stock:25,badge:'sale',tags:['yoga','fitness'],desc:'6mm thick non-slip yoga mat with alignment lines, made from eco-friendly natural rubber.',features:['Natural rubber','6mm thickness','Alignment lines','Non-slip surface','Carry strap included'],sizes:['Standard','XL'],isNew:false},
  {id:10,name:'Running Shoes Elite',cat:'sports',price:9999,oldPrice:null,emoji:'👟',rating:4.8,reviews:1567,stock:0,badge:'new',tags:['running','shoes'],desc:'Carbon fiber plate running shoes with Zoom Air cushioning for marathon performance.',features:['Carbon fiber plate','Zoom Air cushioning','React foam midsole','Breathable upper','Drop 8mm'],sizes:['7','8','9','10','11','12'],isNew:true},
  {id:11,name:'Atomic Habits',cat:'books',price:499,oldPrice:699,emoji:'📖',rating:4.9,reviews:5432,stock:200,badge:'sale',tags:['self-help','bestseller'],desc:'The #1 New York Times bestseller on building good habits and breaking bad ones.',features:['Paperback edition','416 pages','International bestseller','Includes worksheets','Free audiobook code'],sizes:['Paperback','Hardcover','Digital'],isNew:false},
  {id:12,name:'The Psychology of Money',cat:'books',price:399,oldPrice:null,emoji:'💰',rating:4.8,reviews:3210,stock:180,badge:null,tags:['finance','self-help'],desc:'Timeless lessons on wealth, greed, and happiness from Morgan Housel.',features:['Paperback edition','256 pages','Global bestseller','Thought-provoking','Great gift'],sizes:['Paperback','Hardcover'],isNew:true},
];

const COUPONS={SAVE10:{type:'pct',val:10,label:'10% off'},FLAT200:{type:'flat',val:200,label:'₹200 off'},FIRST50:{type:'pct',val:50,label:'50% off first order'}};

const ORDERS=[
  {id:'ORD-1892',date:'Jun 2, 2025',items:['AirPods Pro Max','Vitamin C Serum'],total:30498,status:'delivered',tracking:'TRK988123'},
  {id:'ORD-1753',date:'May 18, 2025',items:['Silk Evening Gown'],total:8499,status:'delivered',tracking:'TRK874521'},
  {id:'ORD-1641',date:'Apr 30, 2025',items:['Yoga Mat Pro','Running Shoes Elite'],total:13498,status:'shipped',tracking:'TRK762345'},
  {id:'ORD-1580',date:'Apr 10, 2025',items:['Artisan Coffee Maker'],total:12999,status:'processing',tracking:null},
];

const USERS=[
  {id:'USR001',name:'Arjun Sharma',email:'arjun@email.com',orders:4,spent:65494,joined:'Jan 2024',status:'active'},
  {id:'USR002',name:'Priya Nair',email:'priya@email.com',orders:12,spent:124000,joined:'Mar 2023',status:'active'},
  {id:'USR003',name:'Kiran Rao',email:'kiran@email.com',orders:2,spent:18000,joined:'Oct 2024',status:'active'},
  {id:'USR004',name:'Ananya Iyer',email:'ananya@email.com',orders:7,spent:89000,joined:'Jun 2023',status:'inactive'},
];

// ═══════════════ STATE ═══════════════
let cart={};
let wishlist=new Set();
let currentFilter='all';
let currentProduct=null;
let appliedCoupon=null;
let reviewRating=0;
let authMode='login';
let currentProfileTab='orders';
let currentAdminTab='products';

// ═══════════════ CORE UTILS ═══════════════
function fmt(n){return'₹'+n.toLocaleString('en-IN')}
function showView(v){
  document.querySelectorAll('.view').forEach(el=>el.classList.remove('active'));
  document.getElementById('view-'+v).classList.add('active');
  window.scrollTo(0,0);
  if(v==='home')renderHome();
  else if(v==='shop')renderShop();
  else if(v==='cart')renderCart();
  else if(v==='wishlist')renderWishlist();
  else if(v==='profile')renderProfile();
  else if(v==='admin')renderAdmin();
  else if(v==='checkout')renderCheckout();
}
function toast(msg,type=''){
  const t=document.getElementById('toast');
  const el=document.createElement('div');
  el.className='toast-msg '+(type);
  el.textContent=msg;
  t.appendChild(el);
  setTimeout(()=>el.classList.add('show'),10);
  setTimeout(()=>{el.classList.remove('show');setTimeout(()=>el.remove(),300)},3000);
}
function updateCartBadge(){
  const n=Object.values(cart).reduce((a,b)=>a+b.qty,0);
  document.getElementById('cart-count').textContent=n;
}
function getTotal(){
  let sub=Object.values(cart).reduce((a,b)=>a+b.price*b.qty,0);
  let disc=0;
  if(appliedCoupon){
    const c=COUPONS[appliedCoupon];
    disc=c.type==='pct'?Math.floor(sub*c.val/100):Math.min(c.val,sub);
  }
  let ship=sub>999?0:99;
  let tax=Math.floor((sub-disc)*0.18);
  let total=sub-disc+ship+tax;
  return{sub,disc,ship,tax,total};
}

// ═══════════════ HOME ═══════════════
function renderHome(){
  // Categories
  const cg=document.getElementById('cat-grid');
  if(cg)cg.innerHTML=CATEGORIES.map(c=>`<div class="cat-card" onclick="showView('shop');filterCat('${c.id}')"><span class="cat-icon">${c.icon}</span><div class="cat-name">${c.name}</div></div>`).join('');
  // Featured
  const fg=document.getElementById('featured-grid');
  if(fg)fg.innerHTML=PRODUCTS.filter(p=>p.rating>=4.7).slice(0,4).map(p=>prodCard(p)).join('');
  // New
  const ng=document.getElementById('new-grid');
  if(ng)ng.innerHTML=PRODUCTS.filter(p=>p.isNew).slice(0,4).map(p=>prodCard(p)).join('');
}

// ═══════════════ SHOP ═══════════════
function filterCat(cat,btn){
  currentFilter=cat;
  document.querySelectorAll('#shop-filters .filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  renderShop();
}
function applyFilters(){renderShop()}
function renderShop(){
  let prods=[...PRODUCTS];
  if(currentFilter!=='all'&&currentFilter!=='sale')prods=prods.filter(p=>p.cat===currentFilter);
  if(currentFilter==='sale')prods=prods.filter(p=>p.badge==='sale'||p.oldPrice);
  const pMin=+document.getElementById('price-min')?.value||0;
  const pMax=+document.getElementById('price-max')?.value||Infinity;
  prods=prods.filter(p=>p.price>=pMin&&p.price<=pMax);
  const sort=document.getElementById('sort-select')?.value||'default';
  if(sort==='price-asc')prods.sort((a,b)=>a.price-b.price);
  else if(sort==='price-desc')prods.sort((a,b)=>b.price-a.price);
  else if(sort==='rating')prods.sort((a,b)=>b.rating-a.rating);
  else if(sort==='newest')prods.sort((a,b)=>b.isNew-a.isNew);
  const rc=document.getElementById('result-count');
  if(rc)rc.textContent=`Showing ${prods.length} product${prods.length!==1?'s':''}`;
  const g=document.getElementById('shop-grid');
  if(g)g.innerHTML=prods.length?prods.map(p=>prodCard(p)).join(''):`<div class="empty-state"><div class="empty-icon">🔍</div><p>No products found. Try adjusting your filters.</p></div>`;
}
function handleSearch(val){
  const q=val.toLowerCase().trim();
  if(!q){renderShop();return}
  const prods=PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)||p.cat.includes(q)||p.tags.some(t=>t.includes(q)));
  const g=document.getElementById('shop-grid');
  if(document.getElementById('view-shop').classList.contains('active')&&g){
    g.innerHTML=prods.length?prods.map(p=>prodCard(p)).join(''):`<div class="empty-state"><div class="empty-icon">🔍</div><p>No results for "${val}"</p></div>`;
    document.getElementById('result-count').textContent=`${prods.length} result${prods.length!==1?'s':''} for "${val}"`;
  }
  if(q)showView('shop');
}

// ═══════════════ PRODUCT CARD ═══════════════
function prodCard(p){
  const wActive=wishlist.has(p.id)?'active':'';
  const disc=p.oldPrice?Math.round((p.oldPrice-p.price)/p.oldPrice*100):0;
  const cartQty=cart[p.id]?.qty||0;
  const soldOut=p.stock===0;
  return`<div class="prod-card" onclick="showDetail(${p.id})">
    <div class="prod-img">
      ${p.badge?`<div class="prod-badge ${p.badge}">${p.badge==='sale'?`-${disc}%`:p.badge.toUpperCase()}</div>`:''}
      <button class="wishlist-btn ${wActive}" onclick="event.stopPropagation();toggleWish(${p.id},this)">${wishlist.has(p.id)?'♥':'♡'}</button>
      ${p.emoji}
    </div>
    <div class="prod-info">
      <div class="prod-cat">${p.cat}</div>
      <div class="prod-name">${p.name}</div>
      <div class="prod-rating">
        <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
        <span class="rating-count">(${p.reviews.toLocaleString()})</span>
      </div>
      <div class="prod-price">
        <span class="price-now">${fmt(p.price)}</span>
        ${p.oldPrice?`<span class="price-old">${fmt(p.oldPrice)}</span><span class="price-save">Save ${disc}%</span>`:''}
      </div>
      <button class="add-cart-btn" ${soldOut?'disabled':''} onclick="event.stopPropagation();addCart(${p.id})">
        ${soldOut?'Out of Stock':cartQty>0?`In Cart (${cartQty}) ✓`:'Add to Cart'}
      </button>
    </div>
  </div>`;
}

// ═══════════════ ADD TO CART ═══════════════
function addCart(id,qty=1,size='Default'){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p||p.stock===0)return;
  if(cart[id]){cart[id].qty+=qty}else{cart[id]={...p,qty,size}}
  updateCartBadge();
  toast(`${p.name} added to cart 🛒`,'success');
  // Re-render grids if visible
  if(document.getElementById('view-shop').classList.contains('active'))renderShop();
  if(document.getElementById('view-home').classList.contains('active'))renderHome();
}
function toggleWish(id,btn){
  const p=PRODUCTS.find(x=>x.id===id);
  if(wishlist.has(id)){wishlist.delete(id);btn.className='wishlist-btn';btn.textContent='♡';toast(`Removed from wishlist`)}
  else{wishlist.add(id);btn.className='wishlist-btn active';btn.textContent='♥';toast(`${p.name} added to wishlist ♥`)}
  if(document.getElementById('view-wishlist').classList.contains('active'))renderWishlist();
}

// ═══════════════ PRODUCT DETAIL ═══════════════
function showDetail(id){
  currentProduct=id;
  const p=PRODUCTS.find(x=>x.id===id);
  showView('detail');
  // Breadcrumb
  document.getElementById('detail-breadcrumb').innerHTML=`<span onclick="showView('home')">Home</span> / <span onclick="showView('shop')">Shop</span> / <span onclick="showView('shop');filterCat('${p.cat}')">${p.cat}</span> / ${p.name}`;
  // Main content
  const wActive=wishlist.has(id)?'active':'';
  const stockHtml=p.stock===0?`<span class="stock-tag out-stock">Out of Stock</span>`:p.stock<10?`<span class="stock-tag low-stock">Only ${p.stock} left!</span>`:`<span class="stock-tag in-stock">In Stock</span>`;
  document.getElementById('detail-content').innerHTML=`
    <div>
      <div class="detail-img">${p.emoji}</div>
      <div class="detail-thumbs">
        ${[p.emoji,'🎁','📦'].map((e,i)=>`<div class="thumb ${i===0?'active':''}">${e}</div>`).join('')}
      </div>
    </div>
    <div class="detail-info">
      <div class="detail-cat">${p.cat.toUpperCase()} — ${p.tags.join(', ')}</div>
      <h1 class="detail-name serif">${p.name}</h1>
      <div class="detail-rating">
        <span class="stars" style="font-size:16px">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
        <span style="font-size:13px;color:var(--c4)">${p.rating} (${p.reviews.toLocaleString()} reviews)</span>
        ${stockHtml}
      </div>
      <div class="detail-price">${fmt(p.price)}</div>
      ${p.oldPrice?`<div class="detail-price-old">${fmt(p.oldPrice)} <span style="font-size:13px;color:var(--green);font-weight:500">Save ${fmt(p.oldPrice-p.price)}</span></div>`:''}
      <p class="detail-desc">${p.desc}</p>
      ${p.sizes&&p.sizes.length>1?`<div class="option-label">Select Option</div><div class="option-btns">${p.sizes.map((s,i)=>`<button class="opt-btn${i===0?' active':''}" onclick="this.parentNode.querySelectorAll('.opt-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${s}</button>`).join('')}</div>`:''}
      <div class="qty-row">
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <span class="qty-val" id="det-qty">1</span>
          <button class="qty-btn" onclick="changeQty(1)">+</button>
        </div>
        <span style="font-size:13px;color:var(--c5)">Max ${p.stock} available</span>
      </div>
      <div class="detail-btns">
        <button class="btn-large btn-dark" ${p.stock===0?'disabled':''} onclick="addCartDetail(${p.id})">Add to Cart 🛒</button>
        <button class="btn-large btn-out ${wActive}" onclick="toggleWish(${p.id},this)" id="det-wish">${wishlist.has(id)?'♥ Wishlisted':'♡ Wishlist'}</button>
      </div>
      ${p.stock>0?`<button class="btn-prim" style="width:100%;padding:13px;margin-bottom:16px" onclick="addCartDetail(${p.id});showView('checkout')">Buy Now →</button>`:''}
      <ul class="feature-list">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
      <div style="margin-top:16px;display:flex;gap:12px;font-size:12px;color:var(--c5)">
        <span>🚚 Free shipping over ₹999</span>
        <span>↩ 30-day returns</span>
        <span>🔒 Secure payment</span>
      </div>
    </div>
  `;
  renderReviews(id);
  // Related
  const related=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==id).slice(0,4);
  document.getElementById('related-grid').innerHTML=related.map(r=>prodCard(r)).join('');
}
let detQty=1;
function changeQty(d){
  const p=PRODUCTS.find(x=>x.id===currentProduct);
  detQty=Math.max(1,Math.min(p.stock||1,detQty+d));
  document.getElementById('det-qty').textContent=detQty;
}
function addCartDetail(id){
  addCart(id,detQty);
  detQty=1;
  if(document.getElementById('det-qty'))document.getElementById('det-qty').textContent=1;
}

// ═══════════════ REVIEWS ═══════════════
const REVIEWS={
  1:[{user:'Meena R',rating:5,date:'May 28, 2025',text:'Absolutely love these! The sound quality is phenomenal and the ANC is incredible.',initials:'MR'},
     {user:'Sanjay K',rating:4,date:'Apr 12, 2025',text:'Premium quality but a bit heavy for long sessions. Sound is top-notch.',initials:'SK'}],
  3:[{user:'Deepa S',rating:5,date:'May 14, 2025',text:'The silk quality is outstanding. Wore it to a wedding and received so many compliments!',initials:'DS'}],
};
function renderReviews(id){
  const revs=REVIEWS[id]||[];
  const p=PRODUCTS.find(x=>x.id===id);
  let html=`<h2 class="serif" style="font-size:26px;font-weight:300;margin-bottom:20px">Reviews & Ratings</h2>`;
  html+=`<div style="display:flex;gap:24px;align-items:center;margin-bottom:24px;padding:20px;background:var(--cw);border:1px solid var(--c7);border-radius:var(--r2)">
    <div style="text-align:center"><div style="font-size:48px;font-weight:300;color:var(--acc);font-family:'Cormorant Garamond',serif">${p.rating}</div><div class="stars" style="font-size:18px">${'★'.repeat(Math.floor(p.rating))}</div><div style="font-size:12px;color:var(--c5);margin-top:4px">${p.reviews.toLocaleString()} reviews</div></div>
    <div style="flex:1">${[5,4,3,2,1].map(s=>`<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span style="font-size:12px;width:20px;color:var(--c5)">${s}★</span><div class="progress-bar" style="flex:1"><div class="progress-fill" style="width:${s===5?72:s===4?18:s===3?7:3}%"></div></div></div>`).join('')}</div>
  </div>`;
  revs.forEach(r=>{
    html+=`<div class="review-card"><div class="review-header"><div class="reviewer-avatar">${r.initials}</div><div><div class="reviewer-name">${r.user}</div><div style="display:flex;gap:6px;align-items:center"><span class="stars" style="font-size:13px">${'★'.repeat(r.rating)}</span><span class="reviewer-date">${r.date}</span></div></div></div><p class="review-text">${r.text}</p></div>`;
  });
  if(!revs.length)html+=`<div class="empty-state" style="padding:30px"><div class="empty-icon">💬</div><p>Be the first to review this product!</p></div>`;
  // Review form
  html+=`<div class="review-form"><h3 style="font-size:16px;font-weight:500;margin-bottom:16px">Write a Review</h3>
    <div class="form-group"><label class="form-label">Your Rating</label><div class="star-select" id="star-sel">${[1,2,3,4,5].map(s=>`<span class="star-sel" onclick="setRating(${s})" onmouseover="previewRating(${s})" onmouseout="resetRatingPreview()">★</span>`).join('')}</div></div>
    <div class="form-group"><label class="form-label">Review Title</label><input class="form-input" id="rev-title" placeholder="Summarize your experience"></div>
    <div class="form-group"><label class="form-label">Your Review</label><textarea class="form-input" id="rev-body" placeholder="Tell others what you think..." style="height:90px;resize:vertical"></textarea></div>
    <button class="btn-prim" onclick="submitReview(${id})">Submit Review</button>
  </div>`;
  document.getElementById('reviews-section').innerHTML=html;
}
function setRating(s){reviewRating=s;updateStars()}
function previewRating(s){document.querySelectorAll('.star-sel').forEach((el,i)=>el.classList.toggle('lit',i<s))}
function resetRatingPreview(){updateStars()}
function updateStars(){document.querySelectorAll('.star-sel').forEach((el,i)=>el.classList.toggle('lit',i<reviewRating))}
function submitReview(id){
  if(!reviewRating){toast('Please select a rating','error');return}
  const title=document.getElementById('rev-title').value;
  const body=document.getElementById('rev-body').value;
  if(!body){toast('Please write your review','error');return}
  if(!REVIEWS[id])REVIEWS[id]=[];
  REVIEWS[id].unshift({user:'Arjun Sharma',rating:reviewRating,date:'Today',text:body,initials:'AS'});
  toast('Review submitted! Thank you ✓','success');
  reviewRating=0;
  renderReviews(id);
}

// ═══════════════ CART ═══════════════
function renderCart(){
  const items=Object.values(cart);
  const list=document.getElementById('cart-items-list');
  if(!items.length){list.innerHTML=`<div class="empty-state"><div class="empty-icon">🛒</div><p>Your cart is empty</p><button class="btn-prim" onclick="showView('shop')">Start Shopping</button></div>`;updateSummary();return}
  list.innerHTML=items.map(item=>`<div class="cart-item">
    <div class="cart-item-img">${item.emoji}</div>
    <div class="cart-item-info">
      <div class="cart-item-name">${item.name}</div>
      <div class="cart-item-opt">${item.size}${item.cat?' · '+item.cat:''}</div>
      <div style="display:flex;align-items:center;gap:12px">
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="updateCartQty(${item.id},-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${item.id},1)">+</button>
        </div>
        <div class="cart-item-price">${fmt(item.price*item.qty)}</div>
      </div>
    </div>
    <button class="remove-btn" onclick="removeCart(${item.id})">🗑</button>
  </div>`).join('');
  updateSummary();
}
function updateCartQty(id,d){
  if(!cart[id])return;
  cart[id].qty=Math.max(1,Math.min(cart[id].stock,cart[id].qty+d));
  updateCartBadge();renderCart();
}
function removeCart(id){
  delete cart[id];
  updateCartBadge();renderCart();
  toast('Item removed from cart');
}
function updateSummary(){
  const{sub,disc,ship,tax,total}=getTotal();
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=fmt(v)};
  set('sum-sub',sub);set('sum-ship',ship);set('sum-disc',disc);set('sum-tax',tax);set('sum-total',total);
}
function applyCoupon(){
  const code=document.getElementById('coupon-input')?.value.trim().toUpperCase();
  const msg=document.getElementById('coupon-msg');
  if(COUPONS[code]){appliedCoupon=code;toast(`Coupon applied: ${COUPONS[code].label}`,'success');if(msg){msg.style.color='var(--green)';msg.textContent=`✓ ${COUPONS[code].label} applied`}updateSummary()}
  else{appliedCoupon=null;if(msg){msg.style.color='var(--red)';msg.textContent='✗ Invalid coupon code'}toast('Invalid coupon','error')}
}

// ═══════════════ CHECKOUT ═══════════════
let checkoutStep=1;
let selectedPay='card';
function renderCheckout(){
  checkoutStep=1;
  updateCheckoutSteps();
  const{total}=getTotal();
  const el=document.getElementById('checkout-total');
  if(el)el.textContent=fmt(total);
  const cl=document.getElementById('checkout-items-list');
  if(cl)cl.innerHTML=Object.values(cart).map(i=>`<div class="summary-row"><span style="font-size:12px">${i.name} ×${i.qty}</span><span>${fmt(i.price*i.qty)}</span></div>`).join('');
}
function checkoutNext(step){
  checkoutStep=step;
  [1,2,3].forEach(s=>{
    const el=document.getElementById('checkout-step-'+s);
    if(el)el.style.display=s===step?'block':'none';
  });
  updateCheckoutSteps();
  if(step===3){
    const ri=document.getElementById('review-items');
    if(ri)ri.innerHTML=`<div style="margin-bottom:12px;font-size:13px;color:var(--c4)"><strong>Shipping to:</strong> ${document.getElementById('fn')?.value||''} ${document.getElementById('ln')?.value||''}, ${document.getElementById('addr')?.value||''}, ${document.getElementById('city')?.value||''}</div>`+Object.values(cart).map(i=>`<div class="summary-row"><span>${i.name} ×${i.qty}</span><span>${fmt(i.price*i.qty)}</span></div>`).join('');
  }
}
function updateCheckoutSteps(){
  [1,2,3].forEach(s=>{
    const el=document.getElementById('step-'+s);
    if(!el)return;
    el.className='step '+(s<checkoutStep?'done':s===checkoutStep?'active':'pending');
  });
}
function selectPay(el,type){
  document.querySelectorAll('.pay-method').forEach(m=>m.classList.remove('active'));
  el.classList.add('active');
  selectedPay=type;
  const cf=document.getElementById('card-fields');
  const uf=document.getElementById('upi-field');
  if(cf)cf.style.display=type==='card'?'block':'none';
  if(uf)uf.style.display=type==='upi'?'block':'none';
}
function formatCard(input){
  let v=input.value.replace(/\D/g,'').substring(0,16);
  input.value=v.replace(/(.{4})/g,'$1 ').trim();
}
function placeOrder(){
  const orderId='ORD-'+Math.floor(1000+Math.random()*9000);
  const{total}=getTotal();
  const items=Object.values(cart).map(i=>i.name);
  ORDERS.unshift({id:orderId,date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}),items,total,status:'processing',tracking:null});
  const sd=document.getElementById('success-details');
  if(sd)sd.innerHTML=`
    <div class="summary-row"><span>Order ID</span><strong>${orderId}</strong></div>
    <div class="summary-row"><span>Items</span><span>${items.join(', ')}</span></div>
    <div class="summary-row"><span>Total Paid</span><strong>${fmt(total)}</strong></div>
    <div class="summary-row"><span>Payment</span><span>${selectedPay==='card'?'Credit/Debit Card':selectedPay==='upi'?'UPI':selectedPay==='cod'?'Cash on Delivery':'Net Banking'}</span></div>
    <div class="summary-row"><span>Estimated Delivery</span><span>Jun 12–15, 2025</span></div>
    <div style="margin-top:12px;padding:10px;background:rgba(39,174,96,.06);border-radius:var(--r);font-size:12px;color:var(--green)">✓ A confirmation email has been sent to arjun@email.com</div>
  `;
  cart={};
  appliedCoupon=null;
  updateCartBadge();
  showView('success');
  toast('Order placed successfully! 🎉','success');
}

// ═══════════════ WISHLIST ═══════════════
function renderWishlist(){
  const wc=document.getElementById('wishlist-content');
  if(!wc)return;
  if(!wishlist.size){wc.innerHTML=`<div class="empty-state"><div class="empty-icon">♡</div><p>Your wishlist is empty.<br>Save products you love!</p><button class="btn-prim" onclick="showView('shop')">Browse Products</button></div>`;return}
  const prods=PRODUCTS.filter(p=>wishlist.has(p.id));
  wc.innerHTML=`<div class="wishlist-grid">${prods.map(p=>prodCard(p)).join('')}</div>`;
}

// ═══════════════ PROFILE ═══════════════
function showTab(tab){
  currentProfileTab=tab;
  document.querySelectorAll('.sidebar-menu li').forEach(li=>li.classList.remove('active'));
  const el=document.getElementById('tab-'+tab);
  if(el)el.classList.add('active');
  renderProfile();
}
function renderProfile(){
  const mc=document.getElementById('profile-main-content');
  if(!mc)return;
  if(currentProfileTab==='orders'){
    mc.innerHTML=`<div><h3 style="font-size:20px;font-weight:300;margin-bottom:20px;font-family:'Cormorant Garamond',serif">My Orders</h3>${ORDERS.map(o=>`
      <div class="order-row">
        <div><div class="order-id">${o.id}</div><div class="order-meta">${o.date} · ${o.items.length} item${o.items.length>1?'s':''}</div><div class="order-meta" style="margin-top:4px">${o.items.join(', ')}</div></div>
        <div style="text-align:right">
          <div class="order-total">${fmt(o.total)}</div>
          <span class="status-badge status-${o.status}">${o.status.charAt(0).toUpperCase()+o.status.slice(1)}</span>
          ${o.tracking?`<div style="font-size:11px;color:var(--acc);margin-top:4px">Track: ${o.tracking}</div>`:''}
        </div>
      </div>`).join('')}</div>`;
  }else if(currentProfileTab==='profile-edit'){
    mc.innerHTML=`<div><h3 style="font-size:20px;font-weight:300;margin-bottom:20px;font-family:'Cormorant Garamond',serif">Edit Profile</h3>
      <div class="checkout-section">
        <div class="form-row"><div class="form-group"><label class="form-label">First Name</label><input class="form-input" value="Arjun"></div><div class="form-group"><label class="form-label">Last Name</label><input class="form-input" value="Sharma"></div></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-input" value="arjun@email.com"></div>
        <div class="form-group"><label class="form-label">Phone</label><input class="form-input" value="+91 98765 43210"></div>
        <div class="form-group"><label class="form-label">Date of Birth</label><input class="form-input" type="date" value="1995-06-15"></div>
        <button class="btn-prim" onclick="toast('Profile updated!','success')">Save Changes</button>
      </div></div>`;
  }else if(currentProfileTab==='addresses'){
    mc.innerHTML=`<div><h3 style="font-size:20px;font-weight:300;margin-bottom:20px;font-family:'Cormorant Garamond',serif">Saved Addresses</h3>
      <div class="order-row" style="flex-direction:column;align-items:flex-start">
        <div style="display:flex;justify-content:space-between;width:100%">
          <div><span class="tag" style="margin-bottom:6px">Home</span><div style="font-size:14px;font-weight:500;margin-top:4px">Arjun Sharma</div><div style="font-size:13px;color:var(--c5);line-height:1.7">123, MG Road, Cantonment<br>Bengaluru, Karnataka – 560001<br>+91 98765 43210</div></div>
          <div><button class="table-action">Edit</button></div>
        </div>
      </div>
      <button class="btn-prim" style="margin-top:12px;padding:10px 20px;font-size:13px" onclick="toast('Add address coming soon!')">+ Add New Address</button></div>`;
  }else if(currentProfileTab==='wishlist-tab'){
    mc.innerHTML=`<div><h3 style="font-size:20px;font-weight:300;margin-bottom:20px;font-family:'Cormorant Garamond',serif">My Wishlist</h3><div class="prod-grid">${[...wishlist].map(id=>prodCard(PRODUCTS.find(p=>p.id===id))).join('')||'<div class="empty-state"><div class="empty-icon">♡</div><p>No items in wishlist</p></div>'}</div></div>`;
  }else if(currentProfileTab==='settings'){
    mc.innerHTML=`<div><h3 style="font-size:20px;font-weight:300;margin-bottom:20px;font-family:'Cormorant Garamond',serif">Settings</h3>
      <div class="checkout-section">
        ${['Email notifications','Order updates','Promotional offers','New arrivals','Review reminders'].map((s,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--c8)"><span style="font-size:13px">${s}</span><label style="cursor:pointer"><input type="checkbox" ${i<3?'checked':''} onchange="toast('Setting updated')"> <span style="font-size:12px;color:var(--c5)">On</span></label></div>`).join('')}
        <div style="margin-top:16px;display:flex;gap:10px">
          <button class="btn-prim" onclick="toast('Settings saved!','success')">Save Preferences</button>
          <button class="btn-small" style="border-color:var(--red);color:var(--red)" onclick="confirmModal('Delete Account','Are you sure you want to delete your account? This action cannot be undone.',()=>toast('Account deletion requested','error'))">Delete Account</button>
        </div>
      </div></div>`;
  }
}

// ═══════════════ ADMIN ═══════════════
function renderAdmin(){
  const stats=[
    {label:'Total Revenue',val:'₹8,42,340',change:'+14.2%',up:true},
    {label:'Total Orders',val:'2,341',change:'+8.7%',up:true},
    {label:'Active Users',val:'1,203',change:'+22.1%',up:true},
    {label:'Products',val:PRODUCTS.length.toString(),change:'',up:true},
    {label:'Avg Order Value',val:'₹3,599',change:'+5.3%',up:true},
    {label:'Return Rate',val:'3.2%',change:'-1.1%',up:true},
  ];
  document.getElementById('admin-stats').innerHTML=stats.map(s=>`<div class="admin-stat"><div class="admin-stat-val">${s.val}</div><div class="admin-stat-label">${s.label}</div>${s.change?`<div class="admin-stat-change ${s.up?'change-up':'change-dn'}">${s.change} this month</div>`:''}</div>`).join('');
  adminTab('products',null);
}
function adminTab(tab,btn){
  currentAdminTab=tab;
  document.querySelectorAll('.admin-tab').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  const c=document.getElementById('admin-content');
  if(tab==='products'){
    c.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><span style="font-size:13px;color:var(--c5)">${PRODUCTS.length} products</span><button class="btn-prim" style="font-size:12px;padding:8px 16px" onclick="toast('Product form opening...','success')">+ Add Product</button></div>
      <div style="background:var(--cw);border:1px solid var(--c7);border-radius:var(--r2);overflow:auto">
        <table class="admin-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        ${PRODUCTS.map(p=>`<tr><td><div style="display:flex;align-items:center;gap:8px">${p.emoji}<div><div style="font-weight:500">${p.name}</div><div style="font-size:11px;color:var(--c5)">#P${p.id.toString().padStart(3,'0')}</div></div></div></td><td><span class="tag">${p.cat}</span></td><td>${fmt(p.price)}</td><td>${p.stock===0?`<span style="color:var(--red);font-weight:500">0 — Out</span>`:p.stock<10?`<span style="color:var(--acc);font-weight:500">${p.stock} — Low</span>`:`<span style="color:var(--green)">${p.stock}</span>`}</td><td><span class="stars" style="font-size:12px">${'★'.repeat(Math.floor(p.rating))}</span> ${p.rating}</td><td><span class="status-badge ${p.stock>0?'status-delivered':'status-cancelled'}">${p.stock>0?'Active':'Inactive'}</span></td><td style="display:flex;gap:4px"><button class="table-action" onclick="toast('Edit: ${p.name}')">Edit</button><button class="table-action" onclick="toast('Deleted','error')">Del</button></td></tr>`).join('')}
        </tbody></table></div>`;
  }else if(tab==='orders'){
    const allOrders=[...ORDERS,
      {id:'ORD-1522',date:'Mar 28',items:['Himalayan Cashmere Shawl','Jade Roller Kit'],total:5898,status:'delivered',tracking:'TRK654321'},
      {id:'ORD-1487',date:'Mar 15',items:['Smart Watch Series X'],total:24999,status:'delivered',tracking:'TRK543210'},
    ];
    c.innerHTML=`<div style="background:var(--cw);border:1px solid var(--c7);border-radius:var(--r2);overflow:auto">
      <table class="admin-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>
      ${allOrders.map((o,i)=>`<tr><td style="font-weight:600;color:var(--acc)">${o.id}</td><td>${USERS[i%USERS.length].name}</td><td style="max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.items.join(', ')}</td><td style="font-weight:500">${fmt(o.total)}</td><td><span class="status-badge status-${o.status}">${o.status}</span></td><td>${o.date}</td><td><button class="table-action" onclick="toast('Viewing order ${o.id}')">View</button></td></tr>`).join('')}
      </tbody></table></div>`;
  }else if(tab==='users'){
    c.innerHTML=`<div style="background:var(--cw);border:1px solid var(--c7);border-radius:var(--r2);overflow:auto">
      <table class="admin-table"><thead><tr><th>User</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${USERS.map(u=>`<tr><td><div style="display:flex;align-items:center;gap:8px"><div style="width:32px;height:32px;border-radius:50%;background:var(--c7);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:var(--c4)">${u.initials||u.name.split(' ').map(n=>n[0]).join('')}</div>${u.name}</div></td><td>${u.email}</td><td>${u.orders}</td><td style="font-weight:500">${fmt(u.spent)}</td><td>${u.joined}</td><td><span class="status-badge status-${u.status==='active'?'delivered':'cancelled'}">${u.status}</span></td><td><button class="table-action" onclick="toast('Viewing ${u.name}')">View</button></td></tr>`).join('')}
      </tbody></table></div>`;
  }else if(tab==='inventory'){
    c.innerHTML=`<div style="background:var(--cw);border:1px solid var(--c7);border-radius:var(--r2);overflow:auto">
      <table class="admin-table"><thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Status</th><th>Reorder Point</th><th>Actions</th></tr></thead><tbody>
      ${PRODUCTS.map(p=>`<tr><td>${p.emoji} ${p.name}</td><td style="font-family:monospace;font-size:12px">SKU-${p.id.toString().padStart(4,'0')}</td><td>
        <div style="display:flex;align-items:center;gap:8px"><div class="progress-bar" style="width:80px"><div class="progress-fill" style="width:${Math.min(100,p.stock/50*100)}%;background:${p.stock===0?'var(--red)':p.stock<10?'var(--acc)':'var(--green)'}"></div></div>${p.stock}</div>
      </td><td><span class="status-badge status-${p.stock===0?'cancelled':p.stock<10?'processing':'delivered'}">${p.stock===0?'Out of Stock':p.stock<10?'Low Stock':'In Stock'}</span></td><td>10 units</td><td><button class="table-action" onclick="restockProd(${p.id})">Restock</button></td></tr>`).join('')}
      </tbody></table></div>`;
  }else if(tab==='coupons'){
    c.innerHTML=`<div style="margin-bottom:16px;display:flex;justify-content:flex-end"><button class="btn-prim" style="font-size:12px;padding:8px 16px" onclick="toast('Coupon form opening...')">+ Create Coupon</button></div>
      <div style="background:var(--cw);border:1px solid var(--c7);border-radius:var(--r2);overflow:auto">
      <table class="admin-table"><thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Uses</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${Object.entries(COUPONS).map(([code,c])=>`<tr><td style="font-family:monospace;font-size:14px;font-weight:600;color:var(--acc)">${code}</td><td>${c.type==='pct'?'Percentage':'Fixed Amount'}</td><td style="font-weight:500">${c.type==='pct'?c.val+'% off':'₹'+c.val+' off'}</td><td>${Math.floor(Math.random()*200)}</td><td><span class="status-badge status-delivered">Active</span></td><td><button class="table-action" onclick="toast('${code} deactivated','error')">Deactivate</button></td></tr>`).join('')}
      </tbody></table></div>
      <div style="margin-top:20px;padding:16px;background:var(--c8);border-radius:var(--r2);font-size:13px;color:var(--c5)">
        <strong>Available Test Coupons:</strong> SAVE10 (10% off) · FLAT200 (₹200 off) · FIRST50 (50% off)
      </div>`;
  }
}
function restockProd(id){
  const p=PRODUCTS.find(x=>x.id===id);
  p.stock+=50;
  toast(`${p.name} restocked (+50 units)`,'success');
  adminTab(currentAdminTab,null);
}

// ═══════════════ AUTH ═══════════════
function toggleAuth(){
  authMode=authMode==='login'?'register':'login';
  document.getElementById('auth-sub').textContent=authMode==='login'?'Sign in to your account':'Create your account';
  document.getElementById('auth-submit-btn').textContent=authMode==='login'?'Sign In':'Create Account';
  document.getElementById('auth-toggle-text').innerHTML=authMode==='login'?"Don't have an account? <span onclick='toggleAuth()'>Create one</span>":"Already have an account? <span onclick='toggleAuth()'>Sign in</span>";
  document.getElementById('auth-extra').style.display=authMode==='register'?'block':'none';
  document.getElementById('forgot-pw').style.display=authMode==='login'?'block':'none';
}
function handleAuth(){
  const email=document.getElementById('auth-email').value;
  const pass=document.getElementById('auth-pass').value;
  if(!email||!pass){toast('Please fill all fields','error');return}
  toast(authMode==='login'?'Welcome back! 👋':'Account created! Welcome to LUMINA 🎉','success');
  setTimeout(()=>showView('home'),800);
}

// ═══════════════ MODAL ═══════════════
function confirmModal(title,body,onOk){
  document.getElementById('modal-title').textContent=title;
  document.getElementById('modal-body').textContent=body;
  document.getElementById('modal-ok').onclick=()=>{onOk();closeModal()};
  document.getElementById('modal').classList.add('open');
}
function closeModal(){document.getElementById('modal').classList.remove('open')}
document.getElementById('modal').addEventListener('click',e=>{if(e.target===document.getElementById('modal'))closeModal()});

// ═══════════════ INIT ═══════════════
showView('home');
updateCartBadge();
