const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const G=[["Лунный фермер",299,"90-е","Платформер"],["Кассетный рейдер",349,"90-е","Аркада"],["Пиксельная гонка",199,"2000-е","Гонки"],["Дискета-детектив",399,"2000-е","Головоломка"],["Башня магов",299,"Инди","Ролевые"],["Подземелье 95",249,"Инди","Ролевые"],["Космический кафетерий",279,"2000-е","Аркада"],["Лабиринт дискет",199,"90-е","Головоломка"],["Турбо-такси",249,"90-е","Гонки"],["Сад на краю света",349,"Инди","Головоломка"],["Рыцарь Пикселя",299,"Инди","Ролевые"],["Ночной экспресс",399,"2000-е","Платформер"]];
const ERAS=["90-е","2000-е","Инди"];
let cart=[],lib=[],promo=false,sel=-1,era=null,q="";

// Обложки рисуются из прямоугольников: 4 сцены, у последних двух цвета меняются местами
const COV={},UD={},SH={};function cv(v){if(COV[v])return`<img class="cv" src="${COV[v]}" alt="" style="object-fit:cover">`;
 const BL="#2F55D4",YE="#F5D547",RE="#D63A3A",NO="#1A1A1A",FI="#EFEAE4",r=(v>>2)%3,A=[BL,RE,"#1F3FA8"][r],P=[RE,BL,YE][r];
 const R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 let b="";
 if(v%4==0)b=R(0,0,100,64,A)+R(68,8,14,14,YE)+R(12,12,22,4,FI)+R(18,8,16,4,FI)+R(0,46,100,18,NO)+R(50,38,26,3,YE)+R(22,32,9,14,P)+R(23.5,28,6,4,FI);
 if(v%4==1)b=R(0,0,100,64,NO)+R(10,10,2,2,FI)+R(34,18,2,2,FI)+R(52,8,2,2,FI)+R(88,24,2,2,FI)+R(72,6,12,12,YE)+R(0,52,100,12,A)+R(62,28,16,24,P)+R(74,40,2,2,YE)+R(20,38,8,14,FI);
 if(v%4==2)b=R(0,0,100,64,P)+R(70,8,14,14,YE)+R(0,38,100,26,NO)+R(8,50,18,3,YE)+R(40,50,18,3,YE)+R(72,50,18,3,YE)+R(30,28,40,9,A)+R(38,21,24,7,A)+R(42,23,16,4,FI)+R(32,35,9,6,NO)+R(59,35,9,6,NO);
 if(v%4==3)b=R(0,0,100,64,YE)+R(75,5,14,14,P)+R(8,22,22,42,A)+R(34,10,22,54,A)+R(60,28,28,36,A)+[[12,28],[12,38],[38,16],[38,26],[38,36],[64,34],[64,44]].map(p=>R(p[0],p[1],5,4,FI)).join("");
 return `<svg class="cv" viewBox="0 0 100 64" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
}
$("#hero").innerHTML=cv(0);

const plural=n=>n+(n%10==1&&n!=11?" объект":n%10>1&&n%10<5&&(n<10||n>20)?" объекта":" объектов");
function render(){
 const list=G.map((g,i)=>[g,i]).filter(([g,i])=>(era?g[2]==era:i<6)&&g[0].toLowerCase().includes(q));
 $("#gl").innerHTML=list.length?list.map(([g,i])=>`<button class="gm rs${i==sel?" sel":""}" data-i="${i}">${cv(i)}<span class="nm">${g[0]}</span><br><span class="pr">${g[1]} ₽</span></button>`).join(""):'<p style="padding:8px">Ничего не найдено.</p>';
 $("#adr").textContent="Байткейд:\\"+(era||"Новинки")+"\\";
 $("#cnt").textContent=plural(list.length);
 $("#sinf").textContent=sel>=0?G[sel][0]+" — "+G[sel][1]+" ₽":"Выберите игру";
 $("#add").disabled=sel<0; $("#opn").disabled=sel<0; $("#up").disabled=!era;
 $("#fold").innerHTML=ERAS.map(e=>`<button class="fd rs${e==era?" sel":""}" data-e="${e}"><svg class="i"><use href="#fo"/></svg><span>${e}</span><small>${plural(G.filter(g=>g[2]==e).length)}</small></button>`).join("");
}
function put(i){if(cart.includes(i)||lib.includes(i)){say("Корзина",cart.includes(i)?"Эта игра уже в корзине.":"Эта игра уже в вашей библиотеке.");return}cart.push(i);$("#cartb").textContent="Корзина "+cart.length;$("#tc").textContent=cart.length+" в корзине";say("Корзина",`Добавлено: «${G[i][0]}» (${G[i][1]} ₽). Всего в корзине: ${cart.length}.`)}

// Диалог в стиле системного окна (alert в опубликованной странице не работает)
const TXT={about:["О проекте","Байткейд — магазин ретро-игр и пиксельных инди-игр. Здесь продают классику, которая запускается на современных компьютерах, а независимые авторы сами публикуют свои игры."],get lib(){return["Библиотека",lib.length?"Куплено: "+lib.map(i=>G[i][0]).join(", ")+".":"Библиотека пуста. Войдите, чтобы увидеть купленные игры."]},login:["Вход","Окно входа появится здесь: имя пользователя, пароль и вкладка «Регистрация»."],help:["Поддержка","Раздел в разработке. Скоро здесь будут ответы на частые вопросы."],terms:["Условия и правила","Раздел в разработке."],bye:["Завершение работы","Уже уходите? Ваша корзина подождёт вас здесь."]};
function say(t,b){$("#dt").textContent=t;$("#db").textContent=b;$("#dlg").hidden=false;$("#dlg .b").focus()}
function sync(){$$(".tk").forEach(t=>t.classList.toggle("on",!$("#"+t.dataset.w).hidden))}
function go(id){const w=$("#"+id);const m=w.closest("main");if(m.hidden)show(m.id=="v-cat"?"catalog":"home");w.hidden=false;sync();$("#sm").hidden=true;w.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"})}

function tasks(){$("#tks").innerHTML="";$$("main:not([hidden]) .win[data-t]").forEach(w=>{const t=document.createElement("button");t.className="b tk";t.dataset.w=w.id;t.textContent=w.dataset.t;t.onclick=()=>{w.hidden=!w.hidden;sync()};$("#tks").append(t)});sync()}
document.addEventListener("click",e=>{
 const c=e.target.closest("button");
 if(!e.target.closest("#sm,#start"))$("#sm").hidden=true;
 if(!c)return;
 if(c.matches("[data-x],[data-m]")){c.closest(".win").hidden=true;sync()}
 else if(c.dataset.d!==undefined)$("#dlg").hidden=true;
 else if(c.dataset.view){location.hash=c.dataset.view;show(c.dataset.view)}
 else if(c.dataset.go){go(c.dataset.go)}
 else if(c.dataset.say){$("#sm").hidden=true;say(...TXT[c.dataset.say])}
 else if(c.dataset.i){sel=+c.dataset.i;render()}
 else if(c.dataset.ci){csel=+c.dataset.ci;renderCat()}
 else if(c.dataset.p){C.p=+c.dataset.p;renderCat()}
 else if(c.id=="opn"){openGame(sel)}
 else if(c.id=="copn"){openGame(csel)}
 else if(c.dataset.gi){openGame(+c.dataset.gi)}
 else if(c.dataset.sh){$("#gcv").innerHTML=cv(+c.dataset.sh)}
 else if(c.dataset.rm){cart=cart.filter(x=>x!=+c.dataset.rm);renderCart()}
 else if(c.dataset.ca){put(+c.dataset.ca);renderCart()}
 else if(c.dataset.us){const[a,b]=c.dataset.us.split(":");$("#gcv").innerHTML=`<img class="cv" src="${SH[a][b]}" alt="" style="object-fit:cover">`}
 else if(c.dataset.e){era=c.dataset.e==era?null:c.dataset.e;sel=-1;render();go("nov")}
});
$("#start").onclick=()=>{const s=$("#sm");s.hidden=!s.hidden;$("#start").setAttribute("aria-expanded",!s.hidden)};
$("#buy").onclick=()=>put(0);
$("#more").onclick=()=>openGame(0);
$("#add").onclick=()=>put(sel);
$("#up").onclick=()=>{era=null;sel=-1;render()};
$("#srch").onclick=()=>$("#q").focus();
$("#q").oninput=e=>{q=e.target.value.trim().toLowerCase();if($("#v-cat").hidden){go("nov");render()}else renderCat()};
$("#cartb").onclick=$("#bin").onclick=()=>openCart();
$("#pub").onclick=()=>openUp();
$("#later").onclick=()=>{$("#aut").hidden=true;sync()};
document.addEventListener("keydown",e=>{if(e.key=="Escape"){$("#dlg").hidden=true;$("#sm").hidden=true}});
const tick=()=>$("#clk").textContent=new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"});tick();setInterval(tick,30000);
// Каталог: фильтры, сортировка и страницы (по 8 игр)
let csel=-1;const C={g:new Set(),e:new Set(),max:500,sort:"new",p:1};
function renderCat(){
 let L=G.map((g,i)=>[g,i]).filter(([g])=>(!C.g.size||C.g.has(g[3]))&&(!C.e.size||C.e.has(g[2]))&&g[1]<=C.max&&g[0].toLowerCase().includes(q));
 const S={new:()=>0,low:(a,b)=>a[0][1]-b[0][1],high:(a,b)=>b[0][1]-a[0][1],name:(a,b)=>a[0][0].localeCompare(b[0][0],"ru")};
 L.sort(S[C.sort]);
 const n=Math.max(1,Math.ceil(L.length/8));C.p=Math.min(C.p,n);
 const part=L.slice((C.p-1)*8,C.p*8);
 $("#cgl").innerHTML=part.length?part.map(([g,i])=>`<button class="gm rs${i==csel?" sel":""}" data-ci="${i}">${cv(i)}<span class="nm">${g[0]}</span><br><span class="pr">${g[1]} ₽ · ${g[3]}</span></button>`).join(""):'<p style="padding:8px">Ничего не найдено. Попробуйте сбросить фильтры.</p>';
 let h=`<button class="b" data-p="${C.p-1}"${C.p<2?" disabled":""}>&lt; Назад</button>`;
 for(let k=1;k<=n;k++)h+=`<button class="b${k==C.p?" on":""}" data-p="${k}">${k}</button>`;
 h+=`<button class="b" data-p="${C.p+1}"${C.p>=n?" disabled":""}>Вперёд &gt;</button>`;
 $("#pgs").innerHTML=h;
 $("#ccnt").textContent=plural(part.length)+" из "+L.length;
 $("#csinf").textContent=csel>=0?G[csel][0]+" — "+G[csel][1]+" ₽":"Выберите игру";
 $("#cadd").disabled=csel<0;$("#copn").disabled=csel<0;$("#pr").textContent="до "+C.max+" ₽";
}
$("#fil").oninput=e=>{const t=e.target;
 if(t.dataset.g)t.checked?C.g.add(t.dataset.g):C.g.delete(t.dataset.g);
 else if(t.dataset.e2)t.checked?C.e.add(t.dataset.e2):C.e.delete(t.dataset.e2);
 else if(t.id=="rng")C.max=+t.value;else if(t.id=="srt")C.sort=t.value;
 C.p=1;renderCat()};
$("#creset").onclick=()=>{C.g.clear();C.e.clear();C.max=500;C.sort="new";C.p=1;$$("#fil input[type=checkbox]").forEach(x=>x.checked=false);$("#rng").value=500;$("#srt").value="new";renderCat()};
$("#cadd").onclick=()=>put(csel);
$("#csrch").onclick=()=>$("#q").focus();
// Переключение между «Главной» и «Каталогом» через #catalog
// Страница игры: автор, описание и похожие игры собираются из данных игры
const AU=["PixelPapa","LunaDev","TapeRider","NoirByte","MageWorks","DungeonDan","CafeBit","DiskLab","TurboFox","GardenBit","KnightPix","NightLine"];
const DS={"Платформер":"Прыгайте по платформам, собирайте бонусы и ищите секретные уровни.","Аркада":"Быстрые раунды, яркие враги и борьба за рекорд.","Гонки":"Скорость, повороты и соревнование с призраками лучших игроков.","Головоломка":"Спокойная игра на логику: каждый уровень придумывает новую хитрость.","Ролевые":"Исследуйте мир, собирайте предметы и прокачивайте героя."};
let gi=0;
function renderGame(i){gi=i;const g=G[i],au=AU[i];
 $("#gmain").dataset.t=g[0];$("#gt").textContent=g[0];$("#gcv").innerHTML=cv(i);
 $("#gsh").innerHTML=[1,2,3,4].map(k=>`<button class="rs" data-sh="${(i+k)%G.length}" aria-label="Скриншот ${k}">${cv((i+k)%G.length)}</button>`).join("");
 $("#gnm").textContent=g[0];$("#ggn").textContent=g[3];$("#gyr").textContent=g[2];$("#gau").textContent=au;$("#gpr").textContent=g[1]+" ₽";
 $("#gnick").textContent=au;$("#gav").textContent=au[0];
 $("#gtx").textContent=g[0]+" — "+g[3].toLowerCase()+" в пиксельном стиле ("+g[2]+").\n\n"+DS[g[3]]+"\n\n* 12 уровней\n* сохранение на дискету\n* музыка в 8 бит\n\nЗапускается на современных компьютерах без лишних настроек.";
 const w=x=>x[3]==g[3]?0:x[2]==g[2]?1:2;
 const sim=G.map((x,k)=>[x,k]).filter(([x,k])=>k!=i).sort((a,b)=>w(a[0])-w(b[0])).slice(0,4);
 $("#gsl").innerHTML=sim.map(([x,k])=>`<button class="gm rs" data-gi="${k}">${cv(k)}<span class="nm">${x[0]}</span><br><span class="pr">${x[1]} ₽</span></button>`).join("");
}
function openGame(i){location.hash="game-"+i;show("game",i)}
$("#gbuy").onclick=()=>put(gi);
$("#gwish").onclick=()=>say("Список желаемого","Войдите, чтобы сохранять игры в список желаемого.");
$("#gauthor").onclick=()=>say("Автор","Список игр автора появится позже.");
// Корзина: список, промокод RETRO (скидка 10%), оформление и окно «Заказ оформлен»
function updCart(){$("#cartb").textContent="Корзина "+cart.length;$("#tc").textContent=cart.length+" в корзине"}
function renderCart(){
 const sum=cart.reduce((s,i)=>s+G[i][1],0),pay=sum-(promo?Math.round(sum*.1):0);
 $("#kl").innerHTML=cart.length?cart.map(i=>`<div class="kr"><div class="kth">${cv(i)}</div><div style="flex:1;min-width:0"><b>${G[i][0]}</b><br><span class="pr" style="padding:0">${G[i][3]}</span></div><span>${G[i][1]} ₽</span><button class="b" data-rm="${i}" aria-label="Убрать: ${G[i][0]}">×</button></div>`).join(""):'<p style="padding:8px 0 14px">Корзина пуста. Загляните в каталог.</p><button class="b p" data-view="catalog">В каталог</button>';
 $("#kt").textContent=sum+" ₽";$("#kpay").textContent=pay+" ₽";$("#pay").disabled=!cart.length;$("#kclr").disabled=!cart.length;
 $("#kmore").innerHTML=G.map((x,k)=>[x,k]).filter(([x,k])=>!cart.includes(k)&&!lib.includes(k)).slice(0,4).map(([x,k])=>`<button class="gm rs" data-ca="${k}">${cv(k)}<span class="nm">${x[0]}</span><br><span class="pr">${x[1]} ₽</span></button>`).join("");
 updCart();
}
$("#kclr").onclick=()=>{cart=[];renderCart()};
$("#apromo").onclick=()=>{promo=$("#promo").value.trim().toUpperCase()=="RETRO";$("#pmsg").textContent=promo?"Промокод применён: скидка 10%.":"Такого промокода нет.";renderCart()};
$("#pay").onclick=()=>{
 if(!/^\S+@\S+\.\S+$/.test($("#mail").value.trim())){$("#err").textContent="Введите e-mail, чтобы получить чек.";$("#mail").focus();return}
 $("#err").textContent="";lib.push(...cart);cart=[];promo=false;$("#pmsg").textContent="";
 $("#stp").textContent="Шаг 3 из 3";$("#stb").style.width="100%";renderCart();$("#done").hidden=false;$("#done .b").focus()};
function openCart(){location.hash="cart";show("cart")}
// Загрузка игры: 4 шага, живой предпросмотр и публикация в каталог
let ust=1,umax=1,ucov=null,ushots=[null,null,null],uzip="";
function updPrev(){
 $("#pcv").innerHTML=ucov?`<img class="cv" src="${ucov}" alt="" style="object-fit:cover">`:cv(G.length);
 $("#pnm").textContent=$("#un").value.trim()||"Название игры";$("#ppr").textContent=($("#upr").value||0)+" ₽";
}
function showStep(){
 $$("#upl [data-p]").forEach(d=>d.hidden=d.dataset.p!=ust);
 $$("#steps .b").forEach(b=>{const s=+b.dataset.st;b.classList.toggle("on",s==ust);b.disabled=s>umax});
 $("#unext").textContent=ust==4?"Опубликовать":"Далее";$("#uerr").textContent="";
 if(ust==4){const box=$("#usum");box.innerHTML="";[["Название",$("#un").value.trim()],["Жанр",$("#ug").value],["Эпоха",$("#ue").value],["Цена",$("#upr").value+" ₽"],["Файл игры",uzip]].forEach(([a,b])=>{const d=document.createElement("div"),s=document.createElement("span"),t=document.createElement("b");d.className="rq";s.textContent=a;t.textContent=b;d.append(s,t);box.append(d)})}
}
function check(s){
 if(s==1){if(!$("#un").value.trim())return"Введите название игры.";if(!$("#ug").value)return"Выберите жанр.";if(!$("#ue").value)return"Выберите эпоху."}
 if(s==2&&!uzip)return"Выберите файл игры в формате .zip.";
 if(s==3){if($("#upr").value===""||+$("#upr").value<0)return"Укажите цену (0 — бесплатно).";if(!$("#ua").checked)return"Подтвердите согласие с условиями."}
 return""}
function setZip(f){if(!f)return;if(!/\.zip$/i.test(f.name)){$("#uerr").textContent="Нужен файл .zip.";return}uzip=f.name;$("#uzn").textContent=f.name;$("#uerr").textContent=""}
function slot(btn,file,set){$(btn).onclick=()=>$(file).click();$(file).onchange=e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/")||f.size>2e6){$("#uerr").textContent="Нужна картинка до 2 МБ.";return}const r=new FileReader();r.onload=()=>{set(r.result);$(btn).innerHTML=`<img src="${r.result}" alt="">`;updPrev()};r.readAsDataURL(f)}}
slot("#ucv","#ucf",u=>ucov=u);[0,1,2].forEach(k=>slot("#us"+k,"#usf"+k,u=>ushots[k]=u));
$("#uzb").onclick=()=>$("#uzf").click();$("#uzf").onchange=e=>setZip(e.target.files[0]);
$("#uz").ondragover=e=>e.preventDefault();$("#uz").ondrop=e=>{e.preventDefault();setZip(e.dataTransfer.files[0])};
$("#upl").addEventListener("input",updPrev);
$("#steps").onclick=e=>{const b=e.target.closest("button");if(b&&!b.disabled){ust=+b.dataset.st;showStep()}};
$("#uback").onclick=()=>{if(ust>1){ust--;showStep()}else{location.hash="catalog";show("catalog")}};
$("#udraft").onclick=()=>say("Черновик","Данные останутся в форме, пока эта страница открыта.");
$("#unext").onclick=()=>{
 const e=check(ust);if(e){$("#uerr").textContent=e;return}
 if(ust<4){ust++;umax=Math.max(umax,ust);showStep();updPrev();return}
 for(const s of [1,2,3]){const m=check(s);if(m){ust=s;showStep();$("#uerr").textContent=m;return}}
 const name=$("#un").value.trim().replace(/[<>&"'`]/g,""),idx=G.length;
 G.push([name,Math.round(+$("#upr").value),$("#ue").value,$("#ug").value]);AU[idx]="Вы";UD[idx]=$("#ud").value.trim();
 if(ucov)COV[idx]=ucov;const sh=ushots.filter(Boolean);if(sh.length)SH[idx]=sh;
 $$("#upl input,#upl textarea").forEach(x=>{if(x.type=="checkbox")x.checked=false;else if(x.type!="file")x.value=""});$("#ug").value="";$("#ue").value="";$("#upr").value=299;
 ["#ucv","#us0","#us1","#us2"].forEach((b,k)=>$(b).textContent=k?String(k):"Обложка");$("#uzn").textContent="Перетащите файл .zip сюда";
 ust=umax=1;ucov=null;ushots=[null,null,null];uzip="";showStep();render();openGame(idx);say("Игра опубликована","«"+name+"» теперь в каталоге.")};
const _rg=renderGame;renderGame=function(i){_rg(i);if(UD[i])$("#gtx").textContent=UD[i];if(SH[i])$("#gsh").innerHTML=SH[i].map((u,k)=>`<button class="rs" data-us="${i}:${k}" aria-label="Скриншот ${k+1}"><img class="cv" src="${u}" alt="" style="object-fit:cover"></button>`).join("")};
function openUp(){location.hash="upload";show("upload")}
function show(v,i){const c=v=="catalog",g=v=="game",k=v=="cart",u=v=="upload";$("#v-home").hidden=c||g||k||u;$("#v-cat").hidden=!c;$("#v-game").hidden=!g;$("#v-cart").hidden=!k;$("#v-up").hidden=!u;$("#sm").hidden=true;$("#done").hidden=true;$$("main:not([hidden]) .win[data-t]").forEach(w=>w.hidden=false);if(c)renderCat();if(g)renderGame(i);if(u){showStep();updPrev()}if(k){$("#stp").textContent="Шаг 2 из 3";$("#stb").style.width="66%";renderCart()}tasks();scrollTo(0,0)}
const route=()=>{const m=/^#game-(\d+)$/.exec(location.hash);if(m&&G[+m[1]])show("game",+m[1]);else show(location.hash=="#catalog"?"catalog":location.hash=="#cart"?"cart":location.hash=="#upload"?"upload":"home")};
document.addEventListener("dblclick",e=>{const b=e.target.closest("[data-i],[data-ci]");if(b)openGame(+(b.dataset.i??b.dataset.ci))});
render();route();addEventListener("hashchange",route);
