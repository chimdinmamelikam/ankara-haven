/* ====== SETTINGS: EDIT THESE ====== */
const CONFIG = {
  whatsapp: "2348064749685",                          // your number, international format, no + or spaces
  paystackKey: "pk_test_8de702108617d560ff85be8f0d338113b0d9b9b7",        // Paystack public key
  orderEndpoint: "https://formspree.io/f/yourFormId"  // Formspree URL: emails paid orders to you
};
/* ================================== */

const CATS = ["Beautiful Hitarget","Colorful Hitarget","For Church","Everyday Wear"];
/* Photos: put images in an "images" folder named wrapper-1.jpg, wrapper-2.jpg ... matching each id.
   k = colour group (warm/cool), s = stock count, nw = show in New Arrivals */
const P = [
 {id:1,n:"Royal Blue Ankara Wrapper",c:CATS[0],p:15000,s:5,k:"cool",nw:1,a:"#1a3a8f",b:"#f4b400",d:"#fff"},
 {id:2,n:"Sunset Blossom Wrapper",c:CATS[0],p:15000,s:3,k:"warm",nw:1,a:"#d9532b",b:"#ffd54f",d:"#4a1d6b"},
 {id:3,n:"Emerald Geometry Wrapper",c:CATS[0],p:15000,s:8,k:"cool",nw:1,a:"#00695c",b:"#ffca28",d:"#fff"},
 {id:4,n:"Golden Savannah Wrapper",c:CATS[3],p:15000,s:6,k:"warm",nw:1,a:"#f2a900",b:"#6a1b9a",d:"#fff"},
 {id:5,n:"Rose Garden Wrapper & Blouse",c:CATS[1],p:15000,s:2,k:"warm",nw:1,a:"#ad1457",b:"#f8bbd0",d:"#fff59d"},
 {id:6,n:"Midnight Royale Wrapper & Blouse",c:CATS[1],p:15000,s:4,k:"cool",nw:1,a:"#161b2e",b:"#c9a227",d:"#d9532b"},
 {id:7,n:"Bridal Gold Owambe Set",c:CATS[2],p:15000,s:3,k:"warm",a:"#8a5a00",b:"#ffe082",d:"#fff"},
 {id:8,n:"Purple Majesty Owambe Set",c:CATS[2],p:15000,s:1,k:"cool",a:"#4a1d6b",b:"#e1bee7",d:"#ffd54f"},
 {id:9,n:"Teal Daisy Everyday Wrapper",c:CATS[3],p:15000,s:10,k:"cool",a:"#0e7c86",b:"#fff",d:"#f4b400"},
 {id:10,n:"Crimson Tribal Wrapper",c:CATS[0],p:15000,s:0,k:"warm",a:"#b3261e",b:"#ffd54f",d:"#161b2e"},
 {id:11,n:"Orange Spice Wrapper & Blouse",c:CATS[1],p:15000,s:5,k:"warm",a:"#e8710a",b:"#fff3c4",d:"#7a1020"},
 {id:12,n:"Ocean Wave Wedding Set",c:CATS[2],p:15000,s:2,k:"cool",a:"#1565c0",b:"#b3e5fc",d:"#fff"}
];
const catImg = ["cat-wrappers","cat-sets","cat-wedding","cat-everyday"];
let cart = [], filt = {cat:"All", colour:""};
const $ = id => document.getElementById(id);
const naira = n => "₦" + n.toLocaleString("en-NG");
const vars = p => `--a:${p.a};--b:${p.b};--d:${p.d}`;
const photo = p => `<div class="ph" style="${vars(p)}"><img src="images/wrapper-${p.id}.jpg" alt="${p.n}" loading="lazy" onerror="this.remove()"></div>`;
const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const toast = m => {const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)};

function card(p){
  return `<div class="card"><div style="position:relative">${photo(p)}<span class="tag">${p.c}</span></div>
  <div class="info"><h3>${p.n}</h3><div class="price">${naira(p.p)}</div>
  <div class="stock">${p.s===0?"Sold out":p.s<=3?"Only "+p.s+" left":""}</div>
  <div class="btns"><button class="add" ${p.s===0?"disabled":""} onclick="add(${p.id})">${p.s===0?"Sold Out":"Add to Cart"}</button>
  <button class="wa" ${p.s===0?"disabled":""} onclick="orderOne(${p.id})">Order on WhatsApp</button></div></div></div>`;
}
function renderShop(){
  const list = P.filter(p=>(filt.cat==="All"||p.c===filt.cat)&&(!filt.colour||p.k===filt.colour));
  $("grid").innerHTML = list.length ? list.map(card).join("") : `<p class="note">No wrappers here yet. Check back soon!</p>`;
  $("tabs").innerHTML = ["All",...CATS].map(c=>`<button class="tab ${filt.cat===c?"on":""}" onclick="setFilter('cat','${c}')">${c}</button>`).join("")
    + (filt.colour?`<button class="tab on" onclick="setFilter('colour','')">${filt.colour==="warm"?"Warm":"Cool"} tones ×</button>`:"");
}
function setFilter(k,v){
  filt[k]=v; if(k==="cat") filt.colour=filt.colour; renderShop();
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
}
function rail(d){$("rail").scrollBy({left:d*280,behavior:"smooth"})}

/* Static sections */
$("rail").innerHTML = P.filter(p=>p.nw).map(card).join("");
$("menu").innerHTML = `<li><a href="#shop" onclick="filt.cat='All';filt.colour='';renderShop()">Shop All</a></li>` + CATS.map(c=>`<li><a onclick="setFilter('cat','${c}')">${c}</a></li>`).join("") + `<li><a href="#about">About</a></li>`;
$("cats").innerHTML = CATS.map((c,i)=>{const p=P.find(x=>x.c===c);return `<a class="tile" onclick="setFilter('cat','${c}')"><div class="ph" style="${vars(p)}"><img src="images/${catImg[i]}.jpg" alt="" onerror="this.remove()"></div><div class="t"><h3>${c}</h3><span>Shop now →</span></div></a>`}).join("");
$("fcats").innerHTML = CATS.map(c=>`<a onclick="setFilter('cat','${c}')">${c}</a>`).join("");
$("marq").innerHTML = ("Wrap yourself in colour<i>✦</i>Ankara wrappers<i>✦</i>Wrapper & blouse sets<i>✦</i>Owambe ready<i>✦</i>Order on WhatsApp<i>✦</i>").repeat(4);
["aboutWa","fwa","waFloat"].forEach(id=>$(id).href = wa("Hello! I have a question about your wrappers."));

/* Cart */
const find = id => P.find(p=>p.id===id);
const subtotal = () => cart.reduce((s,i)=>s+find(i.id).p*i.q,0);
function add(id){
  const it = cart.find(i=>i.id===id), p = find(id);
  if(it){ if(it.q>=p.s) return toast("That’s all we have in stock"); it.q++ } else cart.push({id,q:1});
  render(); toast("Added to cart ✓");
}
function change(id,d){const it=cart.find(i=>i.id===id);it.q=Math.min(it.q+d,find(id).s);if(it.q<1)cart=cart.filter(i=>i.id!==id);render()}
function render(){
  $("count").textContent = cart.reduce((s,i)=>s+i.q,0);
  $("items").innerHTML = cart.length ? cart.map(i=>{const p=find(i.id);return `<div class="item">${photo(p)}<div class="m"><strong>${p.n}</strong><br>${naira(p.p)}<div class="qty"><button onclick="change(${p.id},-1)">−</button>${i.q}<button onclick="change(${p.id},1)">+</button></div></div><strong>${naira(p.p*i.q)}</strong></div>`}).join("")
    : `<p class="empty">Your cart is empty.<br>Find a wrapper that feels like you.</p>`;
  $("sub").textContent = naira(subtotal()); totals();
}
function totals(){const s=Number($("state").value)||0,u=subtotal();$("sub2").textContent=naira(u);$("ship").textContent=naira(s);$("tot").textContent=naira(u+s)}
function toggleCart(o){$("app").classList.toggle("open",o);if(o)showCart()}
function showCart(){$("dtitle").textContent="Your Cart";$("cartView").style.display="flex";$("checkView").style.display="none"}
function showCheckout(){if(!cart.length)return toast("Your cart is empty");$("dtitle").textContent="Shipping & Payment";$("cartView").style.display="none";$("checkView").style.display="flex";totals()}

/* WhatsApp ordering */
function orderOne(id){const p=find(id);window.open(wa(`Hello! I’d like to order:\n${p.n} (${naira(p.p)})\nIs it available?`),"_blank")}
function details(){
  const f=Object.fromEntries(new FormData($("form")).entries()), ship=Number(f.state)||0;
  const items=cart.map(i=>`• ${find(i.id).n} x${i.q} = ${naira(find(i.id).p*i.q)}`).join("\n");
  return {f,ship,items,state:$("state").selectedOptions[0].text,total:subtotal()+ship};
}
function orderCartWA(){
  if(!$("form").reportValidity()) return;
  const d=details();
  window.open(wa(`Hello! I’d like to place an order:\n\n${d.items}\n\nSubtotal: ${naira(subtotal())}\nShipping: ${naira(d.ship)}\nTotal: ${naira(d.total)}\n\nName: ${d.f.name}\nPhone: ${d.f.phone}\nAddress: ${d.f.address}, ${d.f.city}, ${d.state}`),"_blank");
}

/* Paystack */
function pay(e){
  e.preventDefault(); const d=details();
  PaystackPop.setup({
    key:CONFIG.paystackKey,email:d.f.email,amount:d.total*100,currency:"NGN",ref:"ANK"+Date.now(),
    metadata:{custom_fields:[
      {display_name:"Customer",variable_name:"customer",value:d.f.name},
      {display_name:"Phone",variable_name:"phone",value:d.f.phone},
      {display_name:"Address",variable_name:"address",value:`${d.f.address}, ${d.f.city}, ${d.state}`},
      {display_name:"Items",variable_name:"items",value:d.items.replace(/\n/g,"; ")}]},
    callback:function(r){
      fetch(CONFIG.orderEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
        body:JSON.stringify({reference:r.reference,customer:d.f.name,email:d.f.email,phone:d.f.phone,
          address:`${d.f.address}, ${d.f.city}, ${d.state}`,items:d.items,shipping:d.ship,total:d.total})}).catch(()=>{});
      cart=[];render();$("form").reset();showCart();toggleCart(false);toast("Payment successful! We’ll ship soon 🎉");
    },
    onClose:()=>toast("Payment window closed")
  }).openIframe();
}
renderShop(); render();
