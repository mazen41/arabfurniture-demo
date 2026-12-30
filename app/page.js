"use client";
import { useEffect, useState } from "react";
import { IMG } from "./images";

const fmt = (n) => n.toLocaleString("en-US");
const GOVS = ["القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الدقهلية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح","شمال سيناء","جنوب سيناء"];

const PRODUCTS = [
 {id:"white-dining",img:"dining",cat:"dining",price:68500,was:79000,pub:false,
  ar:"سفرة وايت",en:"White Dining Set",
  dAr:"ترابيزة رخام بيضاوية + 6 كراسي بوكليه كريمي + بوفيه بمرايات ونيش زجاج. القطعة اللي في الصورة بالظبط.",
  dEn:"Oval marble table, 6 cream bouclé chairs, mirrored sideboard and glass cabinets — exactly as pictured."},
 {id:"paris",img:"paris",cat:"bedroom",price:92000,was:108000,pub:false,
  ar:"غرفة ماستر باريس",en:"Paris Master Bedroom",
  dAr:"سرير منجّد، كومودينو، تسريحة بمراية، دولاب مرايات وبانكيت. غرفة كاملة متناسقة.",
  dEn:"Upholstered bed, nightstands, mirrored dresser and wardrobe, bench — one coordinated room."},
 {id:"masa",img:"masa",cat:"bedroom",price:84500,was:96000,pub:false,
  ar:"غرفة ماسة",en:"Masa Bedroom",
  dAr:"دولاب منفصل، سرير كبير بهيدبورد بوكليه، تسريحة رهيبة وبانكيت خشب طبيعي.",
  dEn:"Separate wardrobe, large bouclé-headboard bed, statement dresser, natural-wood bench."},
 {id:"badr",img:"badr",cat:"bedroom",price:76000,was:88000,pub:false,
  ar:"غرفة بدر",en:"Badr Bedroom",
  dAr:"سرير بيج منجّد، تسريحة بيضاء بمراية بيضاوية ودولاب خشب. وهي بدر فعلاً.",
  dEn:"Beige upholstered bed, white oval-mirror dresser, wooden wardrobe."},
 {id:"antrieh",img:"dining",cat:"living",price:14500,was:null,pub:true,
  ar:"انتريه الافتتاح",en:"Opening Living Set",
  dAr:"سعر معلن في فيديو الافتتاح: 14,500 جنيه. ملحوظة: عملاء ذكروا إنه مرتبط بشراء 3 غرف — التأكيد عند الطلب.",
  dEn:"Published in their opening video: EGP 14,500. Note: customers reported it is tied to buying 3 rooms — confirmed at order."},
 {id:"bedroom145",img:"masa",cat:"bedroom",price:145000,was:null,pub:true,
  ar:"غرفة نوم خشب طبيعي 100%",en:"100% Natural-Wood Bedroom",
  dAr:"سرير + 2 كومودينو + تسريحة بمراية + دولاب، خشب طبيعي بالكامل. سعر معلن في عروضهم.",
  dEn:"Bed, 2 nightstands, mirrored dresser, wardrobe — fully natural wood. Their published price."},
 {id:"bundle99",img:"badr",cat:"bundles",price:99000,was:124000,pub:true,
  ar:"عرض «بـ99 ألف هتفرش بيتك»",en:"“Furnish Your Home for 99K”",
  dAr:"عرض معلن من العرب للأثاث. تفاصيل القطع المشمولة تُؤكَّد قبل الدفع — هنا مكتوبة قبل ما تدفع.",
  dEn:"Their published offer. Included pieces confirmed before payment — written here, before you pay."},
 {id:"bundle188",img:"paris",cat:"bundles",price:188000,was:231000,pub:true,
  ar:"عرض الـ188 ألف — 4 غرف",en:"188K Offer — 4 Rooms",
  dAr:"أربع غرف بسعر معلن واحد. اختار الغرف، شوف الإجمالي، وادفع — من غير ما تسأل بكام.",
  dEn:"Four rooms at one published price. Pick the rooms, see the total, pay — no need to ask how much."},
];

const WOODS=[{id:"walnut",ar:"جوز غامق",en:"Dark walnut",d:0,f:"none"},
 {id:"oak",ar:"بلوط فاتح",en:"Light oak",d:4500,f:"brightness(1.18) sepia(.35)"},
 {id:"white",ar:"أبيض مطفي",en:"Matte white",d:-2000,f:"brightness(1.3) saturate(.45)"},
 {id:"burg",ar:"عنابي العرب",en:"Arab burgundy",d:6000,f:"sepia(.5) hue-rotate(-28deg) saturate(1.3)"}];
const FABRICS=[{id:"boucle",ar:"بوكليه كريمي",en:"Cream bouclé",d:0},
 {id:"linen",ar:"كتان بيج",en:"Beige linen",d:-3500},
 {id:"velvet",ar:"قطيفة زمردي",en:"Emerald velvet",d:5200}];
const SIZES=[{id:"160",ar:"سرير 160",en:"Bed 160",d:0},{id:"180",ar:"سرير 180",en:"Bed 180",d:7000},{id:"200",ar:"سرير 200",en:"Bed 200",d:12500}];
const EXTRAS=[{id:"wardrobe",ar:"دولاب منفصل إضافي",en:"Extra separate wardrobe",d:28500},
 {id:"bench",ar:"بانكيت خشب طبيعي",en:"Natural-wood bench",d:6900},
 {id:"install",ar:"توصيل + تركيب داخل القاهرة",en:"Delivery + install in Cairo",d:2500}];

const T={
 ar:{demo:"نسخة تجريبية غير رسمية — الأسعار المعلّمة «تقديرية» للعرض فقط، والأسعار المعلنة من منشورات العرب للأثاث موضّحة. الصور حقيقية من حسابهم.",
  nav:["الغرف","صمّم غرفتك","الباقات","المعرض"],cart:"السلة",
  kicker:"العرب للأثاث · مدينة نصر · @arabfurniture_",
  h1a:"السعر مكتوب.",h1b:"من غير",h1c:"«بكام؟»",
  lead:"كل غرفة بسعرها على الكارت. اختار الخشب والقماش والمقاس وشوف الإجمالي بيتكوّن بند بند — واطلب وادفع من هنا، من غير ما تستنى رد «تم التواصل مع حضرتك».",
  cta1:"شوف الغرف بأسعارها",cta2:"صمّم غرفتك",
  stats:[["120K","متابع على إنستجرام"],["مدينة نصر","مصطفى النحاس"],["خشب طبيعي","في الغرف المعلنة"],["كل مصر","شحن للمحافظات"]],
  heroTag:"سفرة وايت — سعر تقديري للعرض",heroNote:"صورة حقيقية من حساب العرب للأثاث",
  mq:"خشب طبيعي ✦ أسعار مكتوبة ✦ غرف كاملة ✦ شحن لكل المحافظات ✦ معرض مدينة نصر ✦ ",
  shopH:"الغرف والقطع — بأسعارها",shopS:"الأسعار التقديرية معلّمة بوضوح، والأسعار اللي أعلنها العرب للأثاث بنفسهم معلّمة «سعر معلن». مفيش سعر بيتبعت في رسالة خاصة.",
  cats:{all:"الكل",bedroom:"غرف نوم",dining:"سفرة",living:"انتريه",bundles:"باقات"},
  pub:"سعر معلن منهم",est:"سعر تقديري — ديمو",egp:"جنيه",add:"ضيف للسلة",added:"اتضافت للسلة ✓",
  cfgH:"صمّم غرفتك على مزاجك",cfgS:"ورشة العرب، بس أونلاين: غيّر الخشب والقماش والمقاس والإضافات، وكل بند بسعره قدامك قبل ما تضيف للسلة.",
  base:"الغرفة الأساسية",wood:"تشطيب الخشب",fabric:"قماش التنجيد",size:"المقاس",extras:"إضافات",
  included:"مشمول",lines:"تفصيل السعر",total:"الإجمالي",cfgAdd:"ضيف الغرفة المصمّمة للسلة",
  bunH:"باقات فرش البيت",bunS:"العروض اللي أعلنوها بنفسهم — هنا تقدر تطلبها فعلياً بدل ما تسأل عن تفاصيلها في الكومنتات.",
  bun:[["بـ99 ألف هتفرش بيتك","99,000",["غرفة نوم كاملة","انتريه","سفرة","تأكيد القطع قبل الدفع"],false],
       ["فرش كامل 145 ألف","145,000",["غرفة ماستر خشب طبيعي","غرفة أطفال / شباب","انتريه + سفرة","شحن للمحافظات"],true],
       ["4 غرف بـ188 ألف","188,000",["أربع غرف من اختيارك","تشطيب خشب موحّد","تركيب داخل القاهرة","تأكيد القطع قبل الدفع"],false]],
  bunBtn:"اطلب الباقة",bunNote:"سعر معلن في منشوراتهم — التفاصيل تُؤكَّد قبل الدفع",
  craftH:"من الورشة لبيتك",craft:[["الخشب","خشب طبيعي في الغرف المعلنة — شوفه ومسكه في معرض مدينة نصر قبل ما تقرر."],
   ["التشطيب","جوز غامق، بلوط فاتح، أبيض مطفي أو عنابي العرب — جرّبهم في المصمّم فوق."],
   ["السعر","مكتوب على كل كارت وبند بند في المصمّم. مفيش «السعر في الخاص»."],
   ["التوصيل","شحن لكل المحافظات زي ما أكّدوا في ردودهم، وتركيب داخل القاهرة."]],
  visitH:"زور المعرض",visit:"فرع مدينة نصر: مصطفى النحاس، امتداد شارع أفريقيا، بعد مدارس المنهل — القاهرة.",
  hours:"يومياً 10 صباحاً – 11 مساءً، الجمعة بعد الصلاة",call:"اتصل",ig:"إنستجرام @arabfurniture_",
  foot:"ديمو غير رسمي من تصميم Mazen — مش الموقع الرسمي للعرب للأثاث. الأسعار التقديرية للعرض فقط.",
  cartH:"سلتك",empty:"السلة فاضية — ضيف غرفة بأسعارها المكتوبة.",checkout:"إتمام الطلب",subtotal:"المجموع",
  shipNote:"الشحن والتركيب يُحسبان حسب المحافظة ويُؤكَّدان قبل الدفع.",
  coH:"إتمام الطلب",name:"الاسم بالكامل",email:"البريد الإلكتروني",phone:"رقم الموبايل (واتساب للتواصل)",
  gov:"المحافظة",city:"المدينة / الحي",addr:"العنوان بالتفصيل",loc:"علامة مميزة / رابط لوكيشن (اختياري)",
  payH:"طريقة الدفع",pays:["الدفع عند الاستلام","بطاقة بنكية عند التأكيد","مقدم حجز + الباقي عند الاستلام"],
  place:"تأكيد الطلب",back:"رجوع للسلة",
  err:"كمّل الاسم وإيميل صحيح وموبايل 11 رقم والعنوان والمحافظة.",
  okH:"تم استلام طلبك ✓",okP:"هنأكّد معاك القطع والشحن قبل أي دفع. رقم طلبك:",okBtn:"كمّل تصفح"},
 en:{demo:"Unofficial demo — prices marked “estimated” are for display only; prices Arab Furniture published themselves are labelled. Photos are real, from their account.",
  nav:["Rooms","Design yours","Bundles","Showroom"],cart:"Cart",
  kicker:"Arab Furniture · Nasr City · @arabfurniture_",
  h1a:"Prices, printed.",h1b:"No more",h1c:"“how much?”",
  lead:"Every room carries its price on the card. Pick the wood, fabric and size and watch the total build line by line — then order and pay here, instead of waiting for a “we've contacted you” reply.",
  cta1:"See rooms & prices",cta2:"Design your room",
  stats:[["120K","Instagram followers"],["Nasr City","Mustafa Al-Nahhas"],["Natural wood","in published rooms"],["All Egypt","governorate shipping"]],
  heroTag:"White Dining — estimated demo price",heroNote:"Real photo from Arab Furniture's account",
  mq:"Natural wood ✦ Printed prices ✦ Complete rooms ✦ Nationwide shipping ✦ Nasr City showroom ✦ ",
  shopH:"Rooms & pieces — with prices",shopS:"Estimated prices are clearly marked; prices Arab Furniture published themselves are marked “published”. No price hides in a private message.",
  cats:{all:"All",bedroom:"Bedrooms",dining:"Dining",living:"Living",bundles:"Bundles"},
  pub:"Their published price",est:"Estimated — demo",egp:"EGP",add:"Add to cart",added:"Added to cart ✓",
  cfgH:"Design your room",cfgS:"The Arab workshop, online: change wood, fabric, size and extras — every line priced in front of you before it reaches the cart.",
  base:"Base room",wood:"Wood finish",fabric:"Upholstery fabric",size:"Size",extras:"Extras",
  included:"included",lines:"Price breakdown",total:"Total",cfgAdd:"Add configured room to cart",
  bunH:"Whole-home bundles",bunS:"The offers they announced themselves — here you can actually order them instead of asking for details in the comments.",
  bun:[["Furnish your home — 99K","99,000",["Complete bedroom","Living set","Dining set","Pieces confirmed before payment"],false],
       ["Full furnishing — 145K","145,000",["Natural-wood master bedroom","Kids / youth room","Living + dining","Governorate shipping"],true],
       ["4 rooms — 188K","188,000",["Four rooms of your choice","Unified wood finish","Installation in Cairo","Pieces confirmed before payment"],false]],
  bunBtn:"Order bundle",bunNote:"Published in their posts — details confirmed before payment",
  craftH:"From workshop to home",craft:[["The wood","Natural wood in the published rooms — see and touch it at the Nasr City showroom first."],
   ["The finish","Dark walnut, light oak, matte white or Arab burgundy — try them in the designer above."],
   ["The price","Printed on every card, line by line in the designer. No “price in DM”."],
   ["Delivery","Shipping to all governorates, as they confirm in replies; installation in Cairo."]],
  visitH:"Visit the showroom",visit:"Nasr City branch: Mustafa Al-Nahhas, Africa Street extension, after Al-Minhil schools — Cairo.",
  hours:"Daily 10am–11pm, Friday after prayer",call:"Call",ig:"Instagram @arabfurniture_",
  foot:"Unofficial demo designed by Mazen — not Arab Furniture's official website. Estimated prices are for display only.",
  cartH:"Your cart",empty:"Cart is empty — add a room with its printed price.",checkout:"Checkout",subtotal:"Subtotal",
  shipNote:"Shipping & installation calculated by governorate, confirmed before payment.",
  coH:"Checkout",name:"Full name",email:"Email",phone:"Mobile (WhatsApp for contact)",
  gov:"Governorate",city:"City / district",addr:"Full address",loc:"Landmark / location link (optional)",
  payH:"Payment method",pays:["Cash on delivery","Card on confirmation","Booking deposit + rest on delivery"],
  place:"Place order",back:"Back to cart",
  err:"Complete name, valid email, 11-digit mobile, address and governorate.",
  okH:"Order received ✓",okP:"We'll confirm pieces and shipping before any payment. Your order number:",okBtn:"Keep browsing"},
};

export default function Page(){
 const [lang,setLang]=useState("ar"); const t=T[lang]; const ar=lang==="ar";
 const [cat,setCat]=useState("all"); const [cart,setCart]=useState([]);
 const [view,setView]=useState(null); const [toast,setToast]=useState("");
 const [base,setBase]=useState(PRODUCTS[2]); const [wood,setWood]=useState(WOODS[0]);
 const [fabric,setFabric]=useState(FABRICS[0]); const [size,setSize]=useState(SIZES[0]);
 const [extras,setExtras]=useState([]); const [pay,setPay]=useState(0);
 const [form,setForm]=useState({name:"",email:"",phone:"",gov:"",city:"",addr:"",loc:""});
 const [err,setErr]=useState(""); const [order,setOrder]=useState("");
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=ar?"rtl":"ltr";},[lang,ar]);
 useEffect(()=>{setErr("");},[view]);
 const cfgTotal=base.price+wood.d+fabric.d+size.d+extras.reduce((s,e)=>s+e.d,0);
 const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const show=(m)=>{setToast(m);setTimeout(()=>setToast(""),2200);};
 const add=(item)=>{setCart(c=>{const f=c.find(i=>i.key===item.key);
   return f?c.map(i=>i.key===item.key?{...i,qty:i.qty+1}:i):[...c,{...item,qty:1}]});show(t.added);};
 const addProduct=(p)=>add({key:p.id,img:p.img,price:p.price,
   name:ar?p.ar:p.en,detail:(p.pub?t.pub:t.est)+" · "+fmt(p.price)+" "+t.egp});
 const addConfig=()=>add({key:"cfg-"+Date.now(),img:base.img,price:cfgTotal,
   name:(ar?base.ar:base.en)+" — "+(ar?"مصمّمة":"configured"),
   detail:[ar?wood.ar:wood.en,ar?fabric.ar:fabric.en,ar?size.ar:size.en,...extras.map(e=>ar?e.ar:e.en)].join(" · ")});
 const toggleExtra=(e)=>setExtras(x=>x.find(i=>i.id===e.id)?x.filter(i=>i.id!==e.id):[...x,e]);
 const place=()=>{const phone=form.phone.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s-]/g,"");
   const ok=cart.length&&form.name.trim()&&/^\S+@\S+\.\S+$/.test(form.email.trim())&&/^01\d{9}$/.test(phone)&&form.gov&&form.addr.trim();
   if(!ok){setErr(t.err);return;} setErr(""); setOrder("AF-"+Math.floor(100000+Math.random()*900000)); setCart([]); setView("ok");};
 const optBtn=(o,cur,set)=>(
   <button key={o.id} className={cur.id===o.id?"on":""} onClick={()=>set(o)}>
     {ar?o.ar:o.en} <small>{o.d===0?t.included:(o.d>0?"+":"")+fmt(o.d)}</small></button>);
 const line=(label,val)=>(<div><span>{label}</span><b>{val===0?t.included:(val>0?"+":"")+fmt(val)+" "+t.egp}</b></div>);

 return(<div dir={ar?"rtl":"ltr"}>
  <div className="demo-bar">{t.demo}</div>
  <header><div className="nav">
    <div className="logo"><span className="logo-mark">AF</span>
      <span>{ar?"العرب للأثاث":"Arab Furniture"}<small>ARAB FURNITURE</small></span></div>
    <nav className="nav-links"><a href="#shop">{t.nav[0]}</a><a href="#design">{t.nav[1]}</a>
      <a href="#bundles">{t.nav[2]}</a><a href="#visit">{t.nav[3]}</a></nav>
    <button className="pill" onClick={()=>setLang(ar?"en":"ar")}>{ar?"EN":"عربي"}</button>
    <button className="cart-btn" onClick={()=>setView("cart")}>{t.cart} ({cart.reduce((s,i)=>s+i.qty,0)})</button>
  </div></header>

  <div className="hero"><div>
    <p className="kicker">{t.kicker}</p>
    <h1>{t.h1a}<br/>{t.h1b} <span className="strike">{t.h1c}</span></h1>
    <p className="lead">{t.lead}</p>
    <div className="cta"><a className="btn" href="#shop">{t.cta1}</a>
      <a className="btn ghost" href="#design">{t.cta2}</a></div>
    <div className="stats">{t.stats.map(s=>(<div key={s[1]}><b>{s[0]}</b><span>{s[1]}</span></div>))}</div>
  </div>
  <div className="hero-img"><img src={IMG.dining} alt={ar?"سفرة وايت":"White dining set"}/>
    <div className="price-tag"><small>{t.heroTag}</small><b>68,500 {t.egp}</b><small>{t.heroNote}</small></div>
  </div></div>

  <div className="marquee"><div>{t.mq.repeat(4)}</div></div>

  <section id="shop"><h2>{t.shopH}</h2><p className="sub">{t.shopS}</p>
    <div className="filters">{Object.keys(t.cats).map(c=>(
      <button key={c} className={cat===c?"on":""} onClick={()=>setCat(c)}>{t.cats[c]}</button>))}</div>
    <div className="grid">{PRODUCTS.filter(p=>cat==="all"||p.cat===cat).map(p=>(
      <article className="card" key={p.id}><img src={IMG[p.img]} alt={ar?p.ar:p.en}/>
        <div className="card-body">
          <span className={"tag"+(p.pub?" pub":"")}>{p.pub?t.pub:t.est}</span>
          <h3>{ar?p.ar:p.en}</h3><p>{ar?p.dAr:p.dEn}</p>
          <div className="price-row"><span className="price">{fmt(p.price)} {t.egp}</span>
            {p.was&&<span className="was">{fmt(p.was)}</span>}</div>
          <button className="add" onClick={()=>addProduct(p)}>{t.add}</button>
        </div></article>))}</div>
  </section>

  <section id="design"><div className="config">
    <div><h2>{t.cfgH}</h2><p className="sub">{t.cfgS}</p>
      <img src={IMG[base.img]} alt={ar?base.ar:base.en} style={{filter:wood.f}}/>
      <p className="price-note" style={{color:"#d9c6a8",marginTop:8}}>{t.heroNote} · {ar?"معاينة التشطيب تقريبية":"finish preview is approximate"}</p></div>
    <div>
      <div className="opt-group"><span>{t.base}</span><div className="opts">
        {PRODUCTS.filter(p=>p.cat==="bedroom"&&!p.pub).map(p=>(
          <button key={p.id} className={base.id===p.id?"on":""} onClick={()=>setBase(p)}>
            {ar?p.ar:p.en} <small>{fmt(p.price)}</small></button>))}</div></div>
      <div className="opt-group"><span>{t.wood}</span><div className="opts">{WOODS.map(o=>optBtn(o,wood,setWood))}</div></div>
      <div className="opt-group"><span>{t.fabric}</span><div className="opts">{FABRICS.map(o=>optBtn(o,fabric,setFabric))}</div></div>
      <div className="opt-group"><span>{t.size}</span><div className="opts">{SIZES.map(o=>optBtn(o,size,setSize))}</div></div>
      <div className="opt-group"><span>{t.extras}</span><div className="opts">
        {EXTRAS.map(e=>(<button key={e.id} className={extras.find(i=>i.id===e.id)?"on":""}
          onClick={()=>toggleExtra(e)}>{ar?e.ar:e.en} <small>+{fmt(e.d)}</small></button>))}</div></div>
      <div className="lines"><b>{t.lines}</b>
        {line(ar?base.ar:base.en,base.price)}{line(ar?wood.ar:wood.en,wood.d)}
        {line(ar?fabric.ar:fabric.en,fabric.d)}{line(ar?size.ar:size.en,size.d)}
        {extras.map(e=>(<div key={e.id}><span>{ar?e.ar:e.en}</span><b>+{fmt(e.d)} {t.egp}</b></div>))}
        <div className="total"><span>{t.total}</span><span>{fmt(cfgTotal)} {t.egp}</span></div></div>
      <button className="btn" style={{width:"100%"}} onClick={addConfig}>{t.cfgAdd}</button>
    </div></div>
  </section>

  <section id="bundles"><h2>{t.bunH}</h2><p className="sub">{t.bunS}</p>
    <div className="bundles">{t.bun.map((b,i)=>(
      <div className={"bundle"+(b[3]?" hot":"")} key={b[0]}>
        <span className="tag pub">{t.pub}</span><h3 style={{margin:"10px 0"}}>{b[0]}</h3>
        <div className="price">{b[1]} {t.egp}</div>
        <ul>{b[2].map(x=>(<li key={x}>{x}</li>))}</ul>
        <p className="price-note" style={b[3]?{color:"#ffd9a0"}:{}}>{t.bunNote}</p>
        <button className="add" style={{width:"100%",marginTop:12}}
          onClick={()=>add({key:"bun"+i,img:["badr","masa","paris"][i],price:[99000,145000,188000][i],name:b[0],detail:t.bunNote})}>
          {t.bunBtn}</button></div>))}</div>
  </section>

  <section><h2>{t.craftH}</h2><div className="craft" style={{marginTop:22}}>
    {t.craft.map((c,i)=>(<div className="step" key={c[0]}><b>0{i+1}</b><h3>{c[0]}</h3><p>{c[1]}</p></div>))}
  </div></section>

  <section id="visit"><div className="visit">
    <div><h2>{t.visitH}</h2><p>{t.visit}<br/>{t.hours}</p></div>
    <div><p>
      <a className="btn" href="tel:+201091813916">{t.call}: 01091813916</a><br/><br/>
      <a className="btn ghost" href="tel:+201011567373">{t.call}: 01011567373</a><br/><br/>
      <a className="btn ghost" href="https://www.instagram.com/arabfurniture_/" target="_blank" rel="noreferrer">{t.ig}</a>
    </p></div></div>
  </section>

  <footer>{t.foot}<br/><span className="en">ARAB FURNITURE — demo concept</span></footer>

  {view&&(<div className="drawer" onClick={()=>setView(null)}>
    <div className="panel" onClick={e=>e.stopPropagation()}>
      <button className="close" aria-label={ar?"إغلاق":"Close"} onClick={()=>setView(null)}>×</button>
      {view==="cart"&&(<><h2>{t.cartH}</h2>
        {cart.length===0?<p>{t.empty}</p>:cart.map(i=>(
          <div className="item" key={i.key}><img src={IMG[i.img]} alt=""/>
            <div style={{flex:1}}><b>{i.name}</b><small>{i.detail}</small>
              <b>{fmt(i.price*i.qty)} {t.egp}</b>
              <div className="qty">
                <button onClick={()=>setCart(c=>c.map(x=>x.key===i.key?{...x,qty:x.qty-1}:x).filter(x=>x.qty>0))}>−</button>
                <span>{i.qty}</span>
                <button onClick={()=>setCart(c=>c.map(x=>x.key===i.key?{...x,qty:x.qty+1}:x))}>+</button>
              </div></div></div>))}
        {cart.length>0&&(<><div className="lines" style={{background:"#f6efe4",borderColor:"#cbb48c"}}>
          <div className="total" style={{color:"var(--burg)",border:"none"}}><span>{t.subtotal}</span><span>{fmt(subtotal)} {t.egp}</span></div>
          <small>{t.shipNote}</small></div>
          <button className="btn" style={{width:"100%"}} onClick={()=>setView("checkout")}>{t.checkout}</button></>)}
      </>)}
      {view==="checkout"&&(<><h2>{t.coH}</h2><form onSubmit={e=>{e.preventDefault();place();}}>
        <label>{t.name}</label><input autoComplete="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <label>{t.email}</label><input autoComplete="email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <label>{t.phone}</label><input autoComplete="tel" inputMode="tel" placeholder="01xxxxxxxxx" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
        <label>{t.gov}</label><select value={form.gov} onChange={e=>setForm({...form,gov:e.target.value})}>
          <option value="">—</option>{GOVS.map(g=>(<option key={g}>{g}</option>))}</select>
        <label>{t.city}</label><input value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>
        <label>{t.addr}</label><textarea autoComplete="street-address" rows="2" value={form.addr} onChange={e=>setForm({...form,addr:e.target.value})}/>
        <label>{t.loc}</label><input value={form.loc} onChange={e=>setForm({...form,loc:e.target.value})}/>
        <label>{t.payH}</label><div className="pay">{t.pays.map((p,i)=>(
          <button type="button" key={p} className={pay===i?"on":""} onClick={()=>setPay(i)}>{p}</button>))}</div>
        <div className="lines" style={{background:"#f6efe4",borderColor:"#cbb48c",marginTop:18}}>
          <div className="total" style={{color:"var(--burg)",border:"none"}}><span>{t.total}</span><span>{fmt(subtotal)} {t.egp}</span></div>
          <small>{t.shipNote}</small></div>
        {err&&<p className="err">{err}</p>}
        <button className="btn" style={{width:"100%",marginTop:14}} type="submit">{t.place}</button>
        <button className="pill" style={{width:"100%",marginTop:10}} type="button" onClick={()=>setView("cart")}>{t.back}</button>
      </form></>)}
      {view==="ok"&&(<div className="success"><div className="big">🪑</div>
        <h2>{t.okH}</h2><p style={{lineHeight:2}}>{t.okP}<br/><b style={{fontSize:24,color:"var(--burg)"}}>{order}</b></p>
        <button className="btn" onClick={()=>setView(null)}>{t.okBtn}</button></div>)}
    </div></div>)}
  {toast&&<div className="toast">{toast}</div>}
 </div>);
}
