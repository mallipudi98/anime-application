'use strict';
const products = [
  {id:'moon-tee',name:'Midnight Arc Tee',category:'Apparel',price:899,tag:'POPULAR',desc:'A dark cotton streetwear tee featuring an original crescent moon ink design.'},
  {id:'fox-hoodie',name:'Ember Fox Hoodie',category:'Apparel',price:1699,tag:'NEW',desc:'A cozy hoodie with a bold, original fox-mask motif.'},
  {id:'violet-figure',name:'Violet Blade Figure',category:'Figures',price:2499,tag:'LIMITED STYLE',desc:'An original fantasy swordswoman collectible with violet accents.'},
  {id:'ember-figure',name:'Ember Spirit Figure',category:'Figures',price:2199,tag:'',desc:'An original orange-haired fantasy spirit figure for your display shelf.'},
  {id:'sakura-print',name:'Sakura Moon Poster',category:'Art',price:499,tag:'',desc:'Crimson blossoms, a moonlit horizon and a tranquil illustrated landscape.'},
  {id:'neon-print',name:'Neon City Art Print',category:'Art',price:799,tag:'NEW',desc:'A cosmic, illustrated cityscape with striking late-night colors.'},
  {id:'arc-tote',name:'Moonarc Canvas Tote',category:'Accessories',price:599,tag:'',desc:'An everyday canvas tote with a monochrome moon emblem.'},
  {id:'star-pins',name:'Star & Fox Pin Set',category:'Accessories',price:349,tag:'',desc:'Two original enamel pin designs inspired by moonlit adventures.'}
].map((product,index)=>({...product,index}));
const byId = Object.fromEntries(products.map(p=>[p.id,p]));
const $ = id => document.getElementById(id);
const money = amount => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(amount);
function load(key,fallback) {try {return JSON.parse(localStorage.getItem('moonarc-'+key)) ?? fallback;} catch {return fallback;}}
function save(key,value){try{localStorage.setItem('moonarc-'+key,JSON.stringify(value));}catch{/* Storage unavailable; session works normally. */}}
let cart=Object.fromEntries(Object.entries(load('cart',{})||{}).filter(([id,q])=>byId[id] && Number.isInteger(q) && q>0 && q<=10));
const savedWishlist=load('wishlist',[]);
let wishlist=new Set(Array.isArray(savedWishlist)?savedWishlist.filter(id=>byId[id]):[]);
let filter='All';
let timer;
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2400);}
function sync(){save('cart',cart);save('wishlist',[...wishlist]);$('bagCount').textContent=Object.values(cart).reduce((a,b)=>a+b,0);$('wishCount').textContent=wishlist.size;}
function add(id) {if(!byId[id])return;if((cart[id]||0)>=10){toast('Maximum 10 of each item.');return;}cart[id]=(cart[id]||0)+1;sync();if($('cartDialog').open)renderCart();toast(byId[id].name+' added to your bag.');}
function toggleWish(id){if(wishlist.has(id)){wishlist.delete(id);toast('Removed from wishlist.');}else{wishlist.add(id);toast('Saved to wishlist.');}sync();renderProducts();}
function setFilter(value){filter=value;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.filter===value);b.setAttribute('aria-pressed',String(b.dataset.filter===value));});renderProducts();}
function renderProducts(){
 const q=$('search').value.trim().toLowerCase();
 let visible=products.filter(p=>(filter==='All'||(filter==='Wishlist'?wishlist.has(p.id):p.category===filter))&&(p.name+' '+p.category+' '+p.desc).toLowerCase().includes(q));
 const sort=$('sort').value;if(sort==='low')visible.sort((a,b)=>a.price-b.price);if(sort==='high')visible.sort((a,b)=>b.price-a.price);if(sort==='name')visible.sort((a,b)=>a.name.localeCompare(b.name));
 $('resultCount').textContent=visible.length+' product'+(visible.length===1?'':'s');
 $('productGrid').innerHTML=visible.map(p=>'<article class="product-card"><div class="photo-block"><button class="product-image tile-'+p.index+'" data-detail="'+p.id+'" aria-label="View '+p.name+'"></button>'+(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'<button class="favorite" data-wish="'+p.id+'" aria-label="Wishlist '+p.name+'" aria-pressed="'+wishlist.has(p.id)+'">'+(wishlist.has(p.id)?'♥':'♡')+'</button></div><div class="card-body"><span class="category">'+p.category+'</span><button class="product-title" data-detail="'+p.id+'">'+p.name+'</button><div class="card-bottom"><strong class="price">'+money(p.price)+'</strong><button class="add" data-add="'+p.id+'">+ Add to bag</button></div></div></article>').join('');
 $('empty').hidden=visible.length!==0;
}
function totals(){const subtotal=Object.entries(cart).reduce((sum,[id,q])=>sum+byId[id].price*q,0);const delivery=subtotal===0||subtotal>=1499?0:99;return {subtotal,delivery,total:subtotal+delivery};}
function renderCart(){
 const entries=Object.entries(cart);
 $('cartLines').innerHTML=entries.length?entries.map(([id,q])=>{const p=byId[id];return '<div class="cart-item"><div class="product-image tile-'+p.index+'" role="img" aria-label="'+p.name+'"></div><div><strong>'+p.name+'</strong><p>'+money(p.price)+' each</p><div class="quantity"><button data-qty="'+id+'" data-delta="-1" aria-label="Decrease '+p.name+'">−</button><span>'+q+'</span><button data-qty="'+id+'" data-delta="1" aria-label="Increase '+p.name+'">+</button></div></div><div><strong>'+money(p.price*q)+'</strong><p><button class="remove" data-remove="'+id+'">Remove</button></p></div></div>';}).join(''):'<div class="empty"><h3>Your bag is empty.</h3><p>Find your next favorite drop.</p></div>';
 const {subtotal,delivery,total}=totals();$('subtotal').textContent=money(subtotal);$('delivery').textContent=delivery?money(delivery):'Free';$('total').textContent=money(total);$('checkout').disabled=!entries.length;
}
function showDetails(id){const p=byId[id];$('productDetail').innerHTML='<div class="detail-layout"><div class="product-image detail-image tile-'+p.index+'" role="img" aria-label="'+p.name+'"></div><div class="detail-text"><span class="category">'+p.category+'</span><h2 id="detailTitle">'+p.name+'</h2><p>'+p.desc+'</p><div class="price">'+money(p.price)+'</div><button class="primary" data-add="'+id+'">Add to bag ↗</button></div></div>';$('productDialog').showModal();}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.dataset.add)add(b.dataset.add);
 if(b.dataset.detail)showDetails(b.dataset.detail);
 if(b.dataset.wish)toggleWish(b.dataset.wish);
 if(b.dataset.filter){setFilter(b.dataset.filter);if(b.classList.contains('collection'))$('shop').scrollIntoView();}
 if(b.dataset.remove){delete cart[b.dataset.remove];sync();renderCart();}
 if(b.dataset.qty){const id=b.dataset.qty;const q=(cart[id]||0)+Number(b.dataset.delta);if(q<1)delete cart[id];else if(q<=10)cart[id]=q;else{toast('Maximum 10 of each item.');return;}sync();renderCart();}
});
$('search').addEventListener('input',renderProducts);$('sort').addEventListener('change',renderProducts);
$('reset').addEventListener('click',()=>{$('search').value='';$('sort').value='featured';setFilter('All');});
$('favorites').addEventListener('click',()=>{setFilter('Wishlist');$('shop').scrollIntoView();});
$('bag').addEventListener('click',()=>{$('orderStatus').textContent='';renderCart();$('cartDialog').showModal();});
$('closeBag').addEventListener('click',()=>$('cartDialog').close());
$('closeProduct').addEventListener('click',()=>$('productDialog').close());
for(const dialog of [$('cartDialog'),$('productDialog')])dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
function theme(value){document.documentElement.dataset.theme=value;save('theme',value);$('theme').textContent=value==='dark'?'☼':'☾';$('theme').setAttribute('aria-label','Switch to '+(value==='dark'?'light':'dark')+' theme');}
theme(load('theme','dark')==='light'?'light':'dark');$('theme').addEventListener('click',()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
$('checkout').addEventListener('click',async()=>{
 if(!Object.keys(cart).length)return;
 $('checkout').disabled=true;$('orderStatus').textContent='Submitting demo order…';
 try{
  const items=Object.entries(cart).map(([id,q])=>id+':'+q).join(',');
  const response=await fetch('api/orders',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({items})});
  if(!response.ok)throw new Error('Unable to place the demo order. Run the Maven/Tomcat app to enable checkout.');
  const result=await response.json();if(!result.demo||!result.reference||result.total!==totals().total)throw new Error('Invalid order response. Please retry.');
  cart={};sync();renderCart();$('orderStatus').textContent='Demo order '+result.reference+' placed. Total '+money(result.total)+'. No payment charged.';
 }catch(error){$('orderStatus').textContent=error.message;renderCart();}
});
sync();setFilter('All');
