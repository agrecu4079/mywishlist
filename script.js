/* =====================================================================
   EDIT THIS SECTION: everything on the page is controlled from here
   ===================================================================== */
const OWNER_NAME   = "Andrei";            // shows as "[Name]'s Christmas List"
const SUBTITLE     = "Gift ideas for the holidays. Thank you for thinking of me!";
const LAST_UPDATED = "Prices last checked Dec 13, 2026";   // set "" to hide
const FOOTER_TEXT  = "Merry Christmas and happy holidays!";
const CURRENCY     = "$";

/* Banner: a wide image behind the title. Best size about 1600 x 400.
   Put your file in the images folder and set its path. Use "" for no banner. */
const BANNER_IMAGE = "images/banner.avif";

/* Corner decorations. true = pixel Christmas trees, false = none.
   Or give your own image paths (small, square-ish PNG/SVG works best). */
const SHOW_TREES   = true;
const LEFT_IMAGE   = "";    // e.g. "images/left.png"  (overrides the tree)
const RIGHT_IMAGE  = "";    // e.g. "images/right.png"

/* Gifts. Prices are set here only.
     name     : item name
     url      : link to the store page ("" hides the button)
     img      : photo path, best size 800 x 600 (4:3). "" shows a gift box.
     price    : current price (number)
     oldPrice : optional earlier price. If different, the card shows the change.
     note     : optional short note, such as size or color                   */
const ITEMS = [
  { name:"Fantek E1 Screwdriver",    url:"https://www.amazon.com/Fanttik-Screwdriver-Precision-E1-MAX/dp/B0BGWRWRX2/ref=sr_1_6?crid=EQ9WM2MLIJ52&dib=eyJ2IjoiMSJ9.6pxABPHrCENSHTVCAGeqlVhhuXHOxpdcXmtPH9qx5cwDG58ze5lWeh8d2HndLD_5rMDAx5CppvhO7IS9zARXV-V-N916uB8eKJ07tbgwltzbdSbaX4svahqLlDZcvmqlCdI85jIzA3M5JeWXi5Hy3QLog7_ruG7q5sPpTr6IDP_0ntZMPNFSNeBFE03FbCsgaAabwxA8_3SrSfMLAOIZCO3RSZVUpxqdvKKexGH5SeJ9lr1bOXLjSdH1KVINyxfJO7raC2lUQC1wDXQwDNaQP6oiHVde7W2dqBEZl3M2eKw.UcFlTNMAVGeU9fW2WMI9X2uvtiU8pDdQQiOTATyTW0o&dib_tag=se&keywords=fantek%2Bscrewdriver&qid=1797180301&sprefix=fantek%2Bscrewdri%2Caps%2C149&sr=8-6&th=1",    img:"screwdriver.webp", price:38.97,  oldPrice:59.97,  note:"For hardware projects and PC Building" },
  { name:"Orthodox Study Bible Leather Edition",  url:"https://orthodoxmarketplace.com/zh/the-orthodox-study-bible-brown-leathersoft-ancient-christianity-speaks-to-today-s-world/?srsltid=AYCX9vKt_AHylbGqWfdV639IcM2tYgIBwAMBYJYGuRW4H1JAVBgKlp_m7ao", img:"bible.png", price:52.79,  oldPrice:79.99,  note:"For prayer and daily study" },
  { name:"Board Game Night Set", url:"https://example.com/board-game", img:"images/item3.svg", price:39.99,  oldPrice:44.50 },
  { name:"Hot Cocoa Gift Tin",   url:"https://example.com/cocoa",      img:"images/item4.svg", price:26.50,  oldPrice:24.00,  note:"The extra marshmallows kind" }
];
/* ===================================================================== */

const $ = s => document.querySelector(s);
const money = n => CURRENCY + (Number.isInteger(n) ? n : n.toFixed(2));
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- pixel art (trees and fallback gift box) ---------- */
function pixel(rows, pal){
  let r="";
  rows.forEach((row,y)=>[...row].forEach((c,x)=>{
    if(pal[c]) r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${pal[c]}"${c==="o"||c==="y"?' class="twinkle"':""}/>`;
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges">${r}</svg>`;
}
const TREE = [
 "......yy......",".....yyyy.....",".....gggg.....","....ggoggg....","...gggggggg...",
 "....gggogg....","...gggggggg...","..ggogggggog..",".gggggggggggg.","...gggogggg...",
 "..gggggggggg..",".ggggoggggogg.","gggggggggggggg","......bb......","......bb......"
];
const TREE_PAL = {y:"#f2c230",g:"#1f7a3f",o:"#e0212f",b:"#6b3f1d"};
const GIFT = ["..rr....rr..",".rrrr..rrrr.","..rrrrrrrr..","....gggg....","ssssggggssss","ssssggggssss","ssssggggssss","ssssggggssss","ssssggggssss","ssssggggssss"];
const giftURI = "data:image/svg+xml;utf8," + encodeURIComponent(pixel(GIFT,{r:"#f2c230",g:"#f2c230",s:"#b3121f"}));

/* ---------- header ---------- */
const titleText = `${OWNER_NAME}'s Christmas List`;
$("#title").textContent = titleText; document.title = titleText;
$("#subtitle").textContent = SUBTITLE;
$("#updated").textContent = LAST_UPDATED;
$("#footerText").textContent = FOOTER_TEXT;
if(BANNER_IMAGE){
  const hero = $("#hero");
  hero.classList.add("has-banner");
  hero.style.backgroundImage = `url("${BANNER_IMAGE}")`;
}
function deco(sel, imgPath){
  if(imgPath) $(sel).innerHTML = `<img src="${esc(imgPath)}" alt="" style="width:100%;display:block">`;
  else if(SHOW_TREES) $(sel).innerHTML = pixel(TREE,TREE_PAL);
}
deco("#treeLeft", LEFT_IMAGE); deco("#treeRight", RIGHT_IMAGE);

/* ---------- cards ---------- */
function card(it){
  const diff = it.oldPrice!=null ? it.price - it.oldPrice : 0;
  const ribbon = diff<0 ? `<div class="ribbon">Price drop!</div>` : "";
  const was = diff!==0 ? `<span class="was">${money(it.oldPrice)}</span>` : "";
  const delta = diff<0 ? `<span class="delta down">▼ ${money(Math.abs(+diff.toFixed(2)))}</span>`
              : diff>0 ? `<span class="delta up">▲ ${money(+diff.toFixed(2))}</span>` : "";
  const img = it.img
    ? `<img src="${esc(it.img)}" alt="${esc(it.name)}" loading="lazy" onerror="this.onerror=null;this.src='${giftURI}';this.className='fallback'">`
    : `<img class="fallback" src="${giftURI}" alt="">`;
  const buy = it.url
    ? `<a class="buy" href="${esc(it.url)}" target="_blank" rel="noopener">View in store</a>`
    : `<span class="buy none">No link</span>`;
  return `<article class="card">
    ${ribbon}
    <div class="thumb">${img}</div>
    <div class="body">
      <h2>${esc(it.name)}</h2>
      ${it.note ? `<p class="note">${esc(it.note)}</p>` : ""}
      <div class="price-row"><span class="price">${money(it.price)}</span>${was}${delta}</div>
      ${buy}
    </div>
  </article>`;
}
function render(){
  let list = ITEMS.slice();
  const s = $("#sort").value;
  if(s==="low") list.sort((a,b)=>a.price-b.price);
  if(s==="high") list.sort((a,b)=>b.price-a.price);
  $("#grid").innerHTML = list.map(card).join("");
}
$("#sort").addEventListener("change", render);

const total = ITEMS.reduce((a,i)=>a+i.price,0);
const drops = ITEMS.reduce((a,i)=>a+(i.oldPrice!=null && i.price<i.oldPrice ? i.oldPrice-i.price : 0),0);
$("#sCount").textContent = ITEMS.length;
$("#sTotal").textContent = money(+total.toFixed(2));
$("#sSave").textContent = money(+drops.toFixed(2));
$("#sSaveBox").classList.toggle("has", drops>0);
render();

/* ---------- snowfall ---------- */
(function(){
  const cv = $("#snow"), ctx = cv.getContext("2d");
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let w,h,flakes=[];
  function mk(any){ const s=[2,3,4][Math.random()*3|0];
    return {x:Math.random()*w, y:any?Math.random()*h:-6, s, v:.4+s*.25, d:Math.random()*Math.PI*2}; }
  function size(){ w=cv.width=innerWidth; h=cv.height=innerHeight;
    flakes = Array.from({length:Math.min(90,Math.floor(w/14))},()=>mk(true)); }
  function tick(){
    ctx.clearRect(0,0,w,h); ctx.fillStyle="rgba(255,255,255,.8)";
    flakes.forEach(f=>{
      f.y+=f.v; f.d+=.02; f.x+=Math.sin(f.d)*.4;
      if(f.y>h) Object.assign(f, mk(false));
      ctx.fillRect(Math.round(f.x), Math.round(f.y), f.s, f.s);
    });
    requestAnimationFrame(tick);
  }
  addEventListener("resize", size); size(); tick();
})();
