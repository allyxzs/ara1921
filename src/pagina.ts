export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1921 — Cheese Board Builder</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#38bdf833,transparent),radial-gradient(820px 520px at 112% 112%,#fbbf242b,transparent),#070b14;color:#eef4fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#38bdf8,#fbbf24);color:#0a0e16}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0;margin-top:20px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:30px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #38bdf8}
.row.warn{border-left-color:#f87171}.row.best{border-left-color:#fbbf24;background:rgba(255,255,255,.1)}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#38bdf8,#fbbf24);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
.boardwrap{display:flex;flex-wrap:wrap;gap:26px;align-items:center}
.board{width:min(340px,80vw);aspect-ratio:1;border-radius:50%;border:14px solid #7c4a16;box-shadow:0 24px 50px rgba(0,0,0,.45),inset 0 0 0 6px #a06624;position:relative;flex:none}
.board b{position:absolute;inset:38%;background:#0b1220;border:2px solid rgba(255,255,255,.35);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px}
.legend{display:flex;flex-direction:column;gap:10px;min-width:min(280px,100%)}
.legend div{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.dot{width:18px;height:18px;border-radius:6px;flex:none}

</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1921</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><h2 data-i18n="hero"></h2><div class="boardwrap"><div class="board" id="board"><b id="board-n">–</b></div><div class="legend" id="legend"></div></div><p class="note" data-i18n="serve"></p></section>
<div class="kpis"><div class="kpi"><span data-i18n="guests"></span><b id="k-guests">–</b></div><div class="kpi"><span data-i18n="total"></span><b id="k-total">–</b></div><div class="kpi"><span data-i18n="balance"></span><b id="k-balance">–</b></div><div class="kpi"><span data-i18n="cost"></span><b id="k-cost">–</b></div></div>
<section class="card"><h2 data-i18n="list"></h2><div id="rows"></div></section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button>
<p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={"en":{"title":"Cheese Board Builder","subtitle":"Balance, wedges and pairings for the table — private and offline.","hero":"The board","list":"Wedges and pairings","guests":"Guests","total":"Total cheese","balance":"Balance","cost":"Est. cost","grams":"g","perperson":"per person","pairwith":"pairs with","missing":"Missing piece","serve":"Serve at 18-20 °C, out of the fridge 45-60 min before.","try":"Build your board","tryhint":"Paste JSON like the example (guests, occasion, cheeses, accompaniments) and build locally.","run":"Build board","ok":"Board updated.","err":"Invalid JSON or cheese data.","limits":"Honest limits: portions are starting points. Check allergens and pregnancy guidance for soft cheeses; keep the board refrigerated until serving."},"pt":{"title":"Montador de Tábua de Queijos","subtitle":"Equilíbrio, fatias e harmonizações para a mesa — privado e offline.","hero":"A tábua","list":"Fatias e harmonizações","guests":"Convidados","total":"Queijo total","balance":"Equilíbrio","cost":"Custo est.","grams":"g","perperson":"por pessoa","pairwith":"harmoniza com","missing":"Peça que falta","serve":"Sirva a 18-20 °C, fora da geladeira 45-60 min antes.","try":"Monte sua tábua","tryhint":"Cole JSON como o exemplo (guests, occasion, cheeses, accompaniments) e monte localmente.","run":"Montar tábua","ok":"Tábua atualizada.","err":"JSON ou dados de queijo inválidos.","limits":"Limites honestos: porções são pontos de partida. Confira alérgenos e orientação na gravidez para queijos moles; mantenha refrigerado até servir."},"es":{"title":"Constructor de Tabla de Quesos","subtitle":"Equilibrio, cuñas y maridajes para la mesa — privado y sin conexión.","hero":"La tabla","list":"Cuñas y maridajes","guests":"Invitados","total":"Queso total","balance":"Equilibrio","cost":"Coste est.","grams":"g","perperson":"por persona","pairwith":"marida con","missing":"Pieza que falta","serve":"Sirve a 18-20 °C, fuera de la nevera 45-60 min antes.","try":"Arma tu tabla","tryhint":"Pega JSON como el ejemplo (guests, occasion, cheeses, accompaniments) y arma localmente.","run":"Armar tabla","ok":"Tabla actualizada.","err":"JSON o datos de queso no válidos.","limits":"Límites honestos: las porciones son puntos de partida. Revisa alérgenos y la guía en el embarazo para quesos blandos; mantén refrigerado hasta servir."}};
let lang=localStorage.getItem("ara1921-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||"");
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function el(id){return document.getElementById(id);}
function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function render(){const d=data,t=I18N[lang];
 el("k-guests").textContent=d.guests; el("k-total").textContent=d.total_g+" "+t.grams;
 el("k-balance").textContent=d.balance_score+"/100"; el("k-cost").textContent=d.total_cost.toFixed(2);
 el("board-n").textContent=d.cheeses.length;
 let acc=0; const stops=d.cheeses.map(c=>{const a=acc; acc+=c.share_pct; return c.color+" "+a+"% "+acc+"%";});
 el("board").style.background="conic-gradient("+stops.join(",")+")";
 el("legend").innerHTML=d.cheeses.map(c=>'<div><span class="dot" style="background:'+c.color+'"></span><strong>'+esc(c.name)+'</strong><span>'+c.grams+" "+t.grams+" · "+c.share_pct+"% · "+c.texture+" · "+c.milk+'</span></div>').join("");
 el("rows").innerHTML=d.cheeses.map(c=>'<div class="row"><strong>'+esc(c.name)+'</strong><span>'+t.pairwith+" "+c.pairings.join(", ")+'</span><strong>'+c.grams+" "+t.grams+'</strong></div>').join("")
  +d.missing.map(m=>'<div class="row warn"><strong>'+t.missing+'</strong><span>'+esc(m)+'</span><strong>!</strong></div>').join("")
  +'<div class="row best"><strong>'+t.balance+'</strong><span>'+d.grams_per_person+" "+t.grams+" "+t.perperson+'</span><strong>'+d.balance_score+"/100</strong></div>";}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1921-lang",lang);apply();});
el("run").onclick=async()=>{try{const r=await fetch("/api/board",{method:"POST",headers:{"Content-Type":"application/json"},body:el("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); el("msg").textContent=I18N[lang].ok;}
 catch(e){el("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
el("input").value=JSON.stringify({"guests":6,"occasion":"appetizer","cheeses":[{"name":"Brie","texture":"soft","milk":"cow","intensity":2,"price_per_100g":9.5},{"name":"Manchego","texture":"hard","milk":"sheep","intensity":3,"price_per_100g":11.0},{"name":"Gorgonzola","texture":"blue","milk":"cow","intensity":5,"price_per_100g":10.0},{"name":"Goat log","texture":"fresh","milk":"goat","intensity":2,"price_per_100g":8.0},{"name":"Comté","texture":"semi","milk":"cow","intensity":3,"price_per_100g":12.5}],"accompaniments":["honey","quince paste","walnuts","grapes","sourdough"]},null,2);
apply();
</script></body></html>
`;
