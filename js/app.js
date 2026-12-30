var PRODUCTS = [
 {id:1,name:"Essential Crew",cat:"essentials",tag:"The Original",price:48,fit:"Classic fitted",fabric:"Combed cotton jersey",weight:"180 GSM",
  desc:"The perfect white T-shirt, refined for a decade. A clean crew neck, a body that follows yours, and cotton that softens with every wash.",
  colors:[{name:"White",hex:"#f4f4f0",slug:null},{name:"Black",hex:"#171717",slug:"black"},{name:"Navy",hex:"#1d2c4e",slug:"navy"},{name:"Sage",hex:"#93a488",slug:"sage"}],
  out:["XS"], low:["XL"]},
 {id:2,name:"Heavyweight Boxy",cat:"heavyweight",tag:"240 GSM",price:68,fit:"Boxy, cropped body",fabric:"Heavyweight cotton",weight:"240 GSM",
  desc:"Cut wide through the body with a substantial hand-feel. Dense, structured cotton that holds its shape from morning to midnight.",
  colors:[{name:"Black",hex:"#171717",slug:null},{name:"Stone",hex:"#cfc4b2",slug:"stone"},{name:"Olive",hex:"#5c6148",slug:"olive"},{name:"Charcoal",hex:"#3c3c3e",slug:"charcoal"}],
  out:["XXL"], low:["M"]},
 {id:3,name:"Oversized Drop",cat:"relaxed",tag:"Drop Shoulder",price:72,fit:"Oversized, drop shoulder",fabric:"Organic cotton jersey",weight:"220 GSM",
  desc:"A dropped shoulder and a long, fluid drape. The silhouette of the season, in stone-washed organic cotton with a matte finish.",
  colors:[{name:"Stone",hex:"#cfc4b2",slug:null},{name:"White",hex:"#f4f2ec",slug:"white"},{name:"Black",hex:"#171717",slug:"black"},{name:"Dusty Blue",hex:"#8fa5b8",slug:"dusty-blue"}],
  out:[], low:["S","M"]},
 {id:4,name:"Slim Fit Crew",cat:"essentials",tag:"Tailored",price:54,fit:"Slim, tapered sleeve",fabric:"Pima cotton jersey",weight:"190 GSM",
  desc:"Tailored through the chest and sleeve for a sharp line under a jacket or on its own. Long-staple pima cotton with a subtle sheen.",
  colors:[{name:"Navy",hex:"#1d2c4e",slug:null},{name:"White",hex:"#f4f2ec",slug:"white"},{name:"Burgundy",hex:"#6e1423",slug:"burgundy"},{name:"Forest",hex:"#234434",slug:"forest"}],
  out:["XS","XXL"], low:[]},
 {id:5,name:"Relaxed Crew",cat:"relaxed",tag:"Garment Dyed",price:56,fit:"Relaxed, straight body",fabric:"Garment-dyed cotton",weight:"200 GSM",
  desc:"Garment-dyed for depth of colour no flat dye can match. Relaxed through the body, finished with a ribbed collar that never sags.",
  colors:[{name:"Sage",hex:"#93a488",slug:null},{name:"Cream",hex:"#efe6d4",slug:"cream"},{name:"Terracotta",hex:"#b65c38",slug:"terracotta"},{name:"Slate",hex:"#5b6672",slug:"slate"}],
  out:[], low:["L"]},
 {id:6,name:"Pocket Tee",cat:"essentials",tag:"Chest Pocket",price:58,fit:"Regular, chest pocket",fabric:"Cotton jersey",weight:"205 GSM",
  desc:"A single chest pocket, cut on the straight grain and bar-tacked at the corners. Workwear honesty, refined to its essence.",
  colors:[{name:"Rust",hex:"#a44a28",slug:null},{name:"Olive",hex:"#5c6148",slug:"olive"},{name:"Sand",hex:"#d9c6a5",slug:"sand"},{name:"Navy",hex:"#1d2c4e",slug:"navy"}],
  out:["S"], low:["M","L"]},
 {id:7,name:"Vintage Wash",cat:"vintage",tag:"Sun-Faded",price:62,fit:"Regular, lived-in",fabric:"Vintage-washed cotton",weight:"210 GSM",
  desc:"Washed down to the softness of a ten-year favourite, with the fade of a summer spent outdoors. No two are exactly alike.",
  colors:[{name:"Charcoal",hex:"#4a4a4c",slug:null},{name:"Washed Blue",hex:"#6d8199",slug:"washed-blue"},{name:"Faded Olive",hex:"#7d7f63",slug:"faded-olive"},{name:"Dusty Rose",hex:"#b98a8a",slug:"dusty-rose"}],
  out:[], low:["XS"]},
 {id:8,name:"Breton Stripe",cat:"vintage",tag:"Marinière",price:64,fit:"Regular, boat-inspired",fabric:"Cotton jersey, yarn-dyed",weight:"195 GSM",
  desc:"The marinière, perfected. Yarn-dyed stripes that never crack or fade, on a clean white ground with a ribbed crew collar.",
  colors:[{name:"White / Navy",hex:"#1d2c4e",slug:null},{name:"White / Rust",hex:"#a44a28",slug:"rust"},{name:"White / Forest",hex:"#234434",slug:"forest"},{name:"White / Black",hex:"#171717",slug:"black"}],
  out:["XXL"], low:[]},
 {id:9,name:"V-Neck",cat:"essentials",tag:"Ribbed V",price:52,fit:"Regular, ribbed V-neck",fabric:"Combed cotton jersey",weight:"185 GSM",
  desc:"A considered V — deep enough to breathe, shallow enough to layer. Ribbed trim holds the line wash after wash.",
  colors:[{name:"Burgundy",hex:"#6e1423",slug:null},{name:"Black",hex:"#171717",slug:"black"},{name:"White",hex:"#f4f2ec",slug:"white"},{name:"Teal",hex:"#175e63",slug:"teal"}],
  out:[], low:["XL","XXL"]}
];
var SIZES = ["XS","S","M","L","XL","XXL"];
var state = { idx:0, color:0, size:"M", view:"front", favs:{}, bag:{}, galleryFilter:"all", sort:"featured", unit:"in" };
var $ = function(id){ return document.getElementById(id); };
var img = $("garmentImg");

function product(){ return PRODUCTS[state.idx]; }
function imgSrc(p, view, colorIdx){
  var c = p.colors[colorIdx==null?0:colorIdx];
  if(view==="model") return "assets/p"+p.id+"-model.webp";
  if(view==="macro") view = "front";
  return "assets/p"+p.id+"-"+view+(c.slug?"-"+c.slug:"")+".webp";
}
function money(n){ return "$"+n.toFixed(n%1?2:0); }
function pad(n){ return (n<10?"0":"")+n; }
function preload(src){ var i=new Image(); i.src=src; return i; }

/* ---------- render product ---------- */
function renderInfo(){
  var p = product();
  $("pKicker").innerHTML = "Cotton · <em>"+p.tag+"</em>";
  $("pName").textContent = p.name;
  $("pDesc").textContent = p.desc;
  $("pPrice").textContent = money(p.price);
  $("pFabric").textContent = p.fabric;
  $("pFit").textContent = p.fit;
  $("pWeight").textContent = p.weight;
  $("counterNow").textContent = pad(state.idx+1);
  $("ghostNum").textContent = pad(state.idx+1)+" — 09";
  document.querySelectorAll("#dots button").forEach(function(d,i){ d.classList.toggle("on", i===state.idx); });
  renderFavToggle();
}
function renderFavToggle(){
  var on = !!state.favs[product().id];
  $("favToggle").setAttribute("aria-pressed", on);
  $("favToggleText").textContent = on ? "Saved to favorites" : "Add to favorites";
}
function renderColors(){
  var p = product(), box = $("swatches"); box.innerHTML = "";
  p.colors.forEach(function(c,i){
    var b = document.createElement("button");
    b.className = "swatch"; b.setAttribute("role","radio");
    b.setAttribute("aria-checked", i===state.color);
    b.setAttribute("aria-label", c.name); b.title = c.name;
    b.innerHTML = "<i style='background:"+c.hex+"'></i>";
    b.onclick = function(){ if(state.color!==i){ state.color=i;
      if(state.view==="model"){ state.view="front";
        document.querySelectorAll("#views button").forEach(function(x){ x.setAttribute("aria-selected", x.dataset.view==="front"); }); }
      renderColors(); swapImage(0); } };
    box.appendChild(b);
  });
  $("colorName").textContent = p.colors[state.color].name;
}
function renderSizes(){
  var p = product(), box = $("sizes"); box.innerHTML = "";
  SIZES.forEach(function(s){
    var out = p.out.indexOf(s)>-1;
    var b = document.createElement("button");
    b.className = "size"+(out?" out":""); b.textContent = s;
    b.setAttribute("role","radio"); b.setAttribute("aria-checked", state.size===s);
    b.setAttribute("aria-label", "Size "+s+(out?" (sold out)":""));
    if(out) b.disabled = true;
    b.onclick = function(){ state.size=s; renderSizes(); };
    box.appendChild(b);
  });
  var avail = $("avail"), txt = $("availText"), add = $("addBtn");
  if(p.out.indexOf(state.size)>-1){
    avail.className="avail out"; txt.textContent = "Sold out in size "+state.size+" — choose another size";
    add.disabled = true; add.textContent = "Sold Out";
  } else if(p.low.indexOf(state.size)>-1){
    avail.className="avail low"; txt.textContent = "Low stock in size "+state.size+" — order soon";
    add.disabled = false; add.textContent = "Add to Bag";
  } else {
    avail.className="avail"; txt.textContent = "In stock · ships within 24 hours";
    add.disabled = false; add.textContent = "Add to Bag";
  }
}
function swapImage(dir){
  var p = product(), src = imgSrc(p, state.view, state.color);
  img.classList.toggle("macro", state.view==="macro");
  img.alt = p.name+" T-shirt in "+p.colors[state.color].name+" — "+state.view+" view";
  var apply = function(){
    img.src = src;
    if(dir!==0 && img.animate){
      img.animate([{transform:"translateX("+(46*dir)+"px)",opacity:0},{transform:"none",opacity:1}],
        {duration:480, easing:"cubic-bezier(.22,.8,.26,1)"});
    } else if(img.animate){
      img.animate([{opacity:.25},{opacity:1}],{duration:220,easing:"ease-out"});
    }
  };
  var pre = preload(src);
  if(pre.decode) pre.decode().then(apply).catch(apply); else apply();
}
function goTo(idx, dir){
  idx = (idx + PRODUCTS.length) % PRODUCTS.length;
  if(idx===state.idx) return;
  state.idx = idx; state.color = 0;
  if(product().out.indexOf(state.size)>-1) state.size = "M";
  ["infoPanel","controlPanel"].forEach(function(id){
    var el=$(id); el.classList.remove("fade-swap"); void el.offsetWidth; el.classList.add("fade-swap");
  });
  renderInfo(); renderColors(); renderSizes(); swapImage(dir||1);
  preload(imgSrc(PRODUCTS[(idx+1)%9],"front",0));
  preload(imgSrc(PRODUCTS[(idx+8)%9],"front",0));
}

/* dots */
PRODUCTS.forEach(function(p,i){
  var b=document.createElement("button");
  b.innerHTML="<i></i>"; b.setAttribute("aria-label","Go to "+p.name);
  b.onclick=function(){ goTo(i, i>state.idx?1:-1); };
  $("dots").appendChild(b);
});
$("prevBtn").onclick=function(){ goTo(state.idx-1,-1); };
$("nextBtn").onclick=function(){ goTo(state.idx+1,1); };
$("homeBtn").onclick=function(){ closeAll(); goTo(0,-1); window.scrollTo({top:0,behavior:"smooth"}); };

/* views */
$("views").addEventListener("click", function(e){
  var b = e.target.closest("button[data-view]"); if(!b) return;
  state.view = b.dataset.view;
  document.querySelectorAll("#views button").forEach(function(x){ x.setAttribute("aria-selected", x===b); });
  swapImage(0);
});

/* swipe + keyboard + wheel */
var tx=null, ty=null;
$("garmentWrap").addEventListener("touchstart",function(e){ tx=e.touches[0].clientX; ty=e.touches[0].clientY; },{passive:true});
$("garmentWrap").addEventListener("touchend",function(e){
  if(tx==null) return;
  var dx=e.changedTouches[0].clientX-tx, dy=e.changedTouches[0].clientY-ty;
  if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4) goTo(state.idx+(dx<0?1:-1), dx<0?1:-1);
  tx=ty=null;
},{passive:true});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){ closeAll(); return; }
  if(document.querySelector(".sheet.open,.drawer.open,.modal.open")) return;
  if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if(e.key==="ArrowRight") goTo(state.idx+1,1);
  if(e.key==="ArrowLeft") goTo(state.idx-1,-1);
});
var wheelLock=0;
$("stage").addEventListener("wheel",function(e){
  if(window.innerWidth<=920) return;
  var now=Date.now(); if(now-wheelLock<950) return;
  if(Math.abs(e.deltaY)>24){ wheelLock=now; goTo(state.idx+(e.deltaY>0?1:-1), e.deltaY>0?1:-1); }
},{passive:true});

/* ---------- favorites ---------- */
function favCount(){ return Object.keys(state.favs).length; }
function renderBadges(){
  var f=favCount(), b=bagCount();
  $("favBadge").hidden = !f; $("favBadge").textContent = f;
  $("bagBadge").hidden = !b; $("bagBadge").textContent = b;
}
function toggleFav(id){
  if(state.favs[id]) delete state.favs[id]; else state.favs[id]=true;
  renderBadges(); renderFavToggle();
  toast(state.favs[id] ? "Saved to favorites" : "Removed from favorites");
}
$("favToggle").onclick=function(){ toggleFav(product().id); };
$("favBtn").onclick=function(){ openGallery("favorites"); };

/* ---------- gallery & search ---------- */
function itemHTML(p){
  var fav = !!state.favs[p.id];
  return "<div class='item' data-id='"+p.id+"'>"+
    "<button class='heart' data-fav='"+p.id+"' aria-pressed='"+fav+"' aria-label='Favorite "+p.name+"'>"+
    "<svg viewBox='0 0 24 24'><path d='M12 20.5C6 16.5 3 13.3 3 9.6 3 6.9 5 5 7.5 5c1.8 0 3.5 1 4.5 2.6C13 6 14.7 5 16.5 5 19 5 21 6.9 21 9.6c0 3.7-3 6.9-9 10.9z'/></svg></button>"+
    "<button class='thumb' data-go='"+p.id+"' aria-label='View "+p.name+"'><img loading='lazy' src='"+imgSrc(p,"front",0)+"' alt='"+p.name+" T-shirt in "+p.colors[0].name+"'></button>"+
    "<div class='meta'><div><div class='name'>"+p.name+"</div><div class='sub'>"+p.colors[0].name+" · "+p.fit+"</div></div>"+
    "<div class='pr'>"+money(p.price)+"</div></div></div>";
}
function bindGrid(el){
  el.querySelectorAll("[data-go]").forEach(function(b){
    b.onclick=function(){
      var i=PRODUCTS.findIndex(function(p){return p.id==b.dataset.go;});
      closeAll(); goTo(i, i>state.idx?1:-1); window.scrollTo({top:0});
    };
  });
  el.querySelectorAll("[data-fav]").forEach(function(b){
    b.onclick=function(){ toggleFav(+b.dataset.fav); renderGallery(); };
  });
}
function renderGallery(){
  var list = PRODUCTS.filter(function(p){
    if(state.galleryFilter==="all") return true;
    if(state.galleryFilter==="favorites") return !!state.favs[p.id];
    return p.cat===state.galleryFilter;
  });
  if(state.sort==="low") list=list.slice().sort(function(a,b){return a.price-b.price;});
  if(state.sort==="high") list=list.slice().sort(function(a,b){return b.price-a.price;});
  if(state.sort==="name") list=list.slice().sort(function(a,b){return a.name.localeCompare(b.name);});
  $("galleryGrid").innerHTML = list.map(itemHTML).join("");
  bindGrid($("galleryGrid"));
  $("galleryEmpty").hidden = list.length>0;
  $("galleryTitle").textContent = state.galleryFilter==="favorites" ? "Favorites" : "The Collection";
  document.querySelectorAll("#galleryFilters .chip").forEach(function(c){
    c.setAttribute("aria-pressed", c.dataset.filter===state.galleryFilter);
  });
}
$("galleryFilters").addEventListener("click",function(e){
  var c=e.target.closest(".chip"); if(!c) return;
  state.galleryFilter=c.dataset.filter; renderGallery();
});
$("sortSel").onchange=function(){ state.sort=this.value; renderGallery(); };
function openGallery(filter){
  state.galleryFilter = filter||"all"; renderGallery();
  openLayer($("gallerySheet"));
}
document.querySelectorAll("[data-open-gallery]").forEach(function(b){
  b.onclick=function(){ openGallery(b.dataset.openGallery); };
});

function renderSearch(q){
  q=(q||"").trim().toLowerCase();
  var list = PRODUCTS.filter(function(p){
    if(!q) return true;
    var hay=(p.name+" "+p.cat+" "+p.fit+" "+p.fabric+" "+p.desc+" "+p.colors.map(function(c){return c.name;}).join(" ")).toLowerCase();
    return q.split(/\s+/).every(function(w){ return hay.indexOf(w)>-1; });
  });
  $("searchGrid").innerHTML=list.map(itemHTML).join("");
  bindGrid($("searchGrid"));
  $("searchEmpty").hidden=list.length>0;
  $("searchHint").textContent = q ? list.length+" result"+(list.length===1?"":"s")+" for “"+q+"”" : "Nine styles · try “boxy”, “sage” or “stripe”";
}
$("searchBtn").onclick=function(){ renderSearch($("searchInput").value); openLayer($("searchSheet")); setTimeout(function(){$("searchInput").focus();},350); };
$("searchInput").addEventListener("input",function(){ renderSearch(this.value); });

/* ---------- bag ---------- */
function bagCount(){ return Object.values(state.bag).reduce(function(a,i){return a+i.qty;},0); }
function bagSubtotal(){ return Object.values(state.bag).reduce(function(a,i){return a+i.qty*PRODUCTS[i.idx].price;},0); }
$("addBtn").onclick=function(){
  var p=product(), key=p.id+"|"+state.color+"|"+state.size;
  if(state.bag[key]) state.bag[key].qty++;
  else state.bag[key]={idx:state.idx,color:state.color,size:state.size,qty:1};
  renderBadges(); renderBag();
  openLayer($("bagDrawer"));
};
function renderBag(){
  var keys=Object.keys(state.bag), body=$("bagBody");
  $("bagTitle").textContent = "Your Bag"+(bagCount()?" ("+bagCount()+")":"");
  if(!keys.length){
    body.innerHTML="<div class='empty'><b>Your bag is empty</b>Beautiful cotton is waiting.<br><br>"+
      "<button class='chip' id='emptyShop'>View the collection</button></div>";
    $("bagFoot").hidden=true;
    var b=$("emptyShop"); if(b) b.onclick=function(){ openGallery("all"); };
    return;
  }
  body.innerHTML=keys.map(function(k){
    var it=state.bag[k], p=PRODUCTS[it.idx];
    return "<div class='bag-item'><img src='"+imgSrc(p,"front",it.color)+"' alt='"+p.name+"'>"+
      "<div class='info'><div class='name'>"+p.name+"</div>"+
      "<div class='sub'>"+p.colors[it.color].name+" · Size "+it.size+"</div>"+
      "<span class='qty'><button data-dec='"+k+"' aria-label='Decrease quantity'>−</button><span>"+it.qty+"</span>"+
      "<button data-inc='"+k+"' aria-label='Increase quantity'>+</button></span></div>"+
      "<div class='right'><span class='pr'>"+money(p.price*it.qty)+"</span>"+
      "<button class='remove' data-remove='"+k+"'>Remove</button></div></div>";
  }).join("");
  body.querySelectorAll("[data-inc]").forEach(function(b){ b.onclick=function(){ state.bag[b.dataset.inc].qty++; syncBag(); }; });
  body.querySelectorAll("[data-dec]").forEach(function(b){ b.onclick=function(){
    var k=b.dataset.dec; state.bag[k].qty--; if(state.bag[k].qty<1) delete state.bag[k]; syncBag(); }; });
  body.querySelectorAll("[data-remove]").forEach(function(b){ b.onclick=function(){ delete state.bag[b.dataset.remove]; syncBag(); }; });
  var sub=bagSubtotal(), ship=sub>=150?0:12;
  $("bagFoot").hidden=false;
  $("freeShip").innerHTML = ship===0
    ? "You have unlocked <b>free shipping</b>.<div class='bar'><i style='width:100%'></i></div>"
    : money(150-sub)+" away from free shipping<div class='bar'><i style='width:"+Math.min(100,sub/150*100)+"%'></i></div>";
  $("totals").innerHTML =
    "<div><span>Subtotal</span><span>"+money(sub)+"</span></div>"+
    "<div><span>Shipping</span><span>"+(ship?money(ship):"Free")+"</span></div>"+
    "<div class='grand'><span>Total</span><span>"+money(sub+ship)+"</span></div>";
}
function syncBag(){ renderBadges(); renderBag(); }
$("bagBtn").onclick=function(){ renderBag(); openLayer($("bagDrawer")); };
$("checkoutBtn").onclick=function(){
  var total=bagSubtotal()+(bagSubtotal()>=150?0:12), n=bagCount();
  var ref="CT-"+Math.floor(100000+Math.random()*900000);
  state.bag={}; renderBadges();
  $("bagFoot").hidden=true;
  $("bagTitle").textContent="Order Confirmed";
  $("bagBody").innerHTML="<div class='confirm'><div class='tick'>✓</div><h3>Thank you</h3>"+
    "<p>Order <b style='color:#111'>"+ref+"</b> · "+n+" item"+(n===1?"":"s")+" · "+money(total)+"<br>"+
    "A confirmation is on its way to your inbox.<br>Your cotton ships within 24 hours.</p><br>"+
    "<button class='chip' id='keepShopping'>Continue shopping</button></div>";
  $("keepShopping").onclick=function(){ closeAll(); };
};

/* ---------- size guide ---------- */
var SIZE_ROWS=[["XS",34,26,16.5,7.5],["S",36,27,17.5,8],["M",39,28,18.5,8.5],["L",42,29,19.5,9],["XL",45,30,20.5,9.5],["XXL",48,31,21.5,10]];
function renderSizeTable(){
  var cm = state.unit==="cm";
  $("unitWord").textContent = cm?"centimetres":"inches";
  $("unitIn").setAttribute("aria-pressed",!cm); $("unitCm").setAttribute("aria-pressed",cm);
  document.querySelector("#sizeTable tbody").innerHTML = SIZE_ROWS.map(function(r){
    var vals=r.slice(1).map(function(v){ return cm?Math.round(v*2.54):v; });
    return "<tr"+(r[0]===state.size?" class='hl'":"")+"><td>"+r[0]+"</td><td>"+vals.join("</td><td>")+"</td></tr>";
  }).join("");
}
$("unitIn").onclick=function(){ state.unit="in"; renderSizeTable(); };
$("unitCm").onclick=function(){ state.unit="cm"; renderSizeTable(); };
function openSizeGuide(){ renderSizeTable(); openLayer($("sizeModal")); }
$("sizeGuideBtn").onclick=openSizeGuide;
$("sizeGuideNav").onclick=openSizeGuide;

/* ---------- layers ---------- */
function openLayer(el){
  document.querySelectorAll(".sheet.open,.drawer.open,.modal.open").forEach(function(x){ if(x!==el){x.classList.remove("open");x.setAttribute("aria-hidden","true");} });
  el.classList.add("open"); el.setAttribute("aria-hidden","false");
  $("scrim").classList.add("open");
  document.body.style.overflow="hidden";
}
function closeAll(){
  document.querySelectorAll(".sheet.open,.drawer.open,.modal.open").forEach(function(x){ x.classList.remove("open"); x.setAttribute("aria-hidden","true"); });
  $("scrim").classList.remove("open");
  document.body.style.overflow="";
}
$("scrim").onclick=closeAll;
document.querySelectorAll("[data-close]").forEach(function(b){ b.onclick=closeAll; });

var toastTimer;
function toast(msg){
  var t=$("toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){ t.classList.remove("show"); },2600);
}

/* init */
renderInfo(); renderColors(); renderSizes(); swapImage(0); renderBadges();
preload(imgSrc(PRODUCTS[1],"front",0));
