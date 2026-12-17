/* ============ HELPERS ============ */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n.toLocaleString('ru-RU')+' ₸';
const store={
  get(k,d){try{const v=localStorage.getItem('sh3_'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('sh3_'+k,JSON.stringify(v))}catch(e){}}
};

/* ============ DATA ============ */
const GAMES=[
  {id:1,title:'Операция «Алатау»',off:2,time:'09:00',place:'Sparta, Коксай',city:'Алматинская обл.',type:'Сценарий',total:60,taken:48,price:8000,desc:'Большая сценарная игра на 8 часов на открытой местности. Две стороны, захват точек, эвакуация VIP. Мангал на базе.'},
  {id:2,title:'Городской штурм',off:6,time:'10:30',place:'Кристалл, ул. Индустриальная',city:'Алматы',type:'CQB',total:40,taken:32,price:6000,desc:'Закрытое помещение, быстрые раунды по 15 минут. Обязательна защита лица.'},
  {id:3,title:'Зимний рейд',off:9,time:'08:00',place:'Sparta, Коксай',city:'Алматинская обл.',type:'Милсим',total:80,taken:76,price:15000,desc:'Милсим-выходные: рации, ПНВ, полевая кухня. Ночёвка на базе.'},
  {id:4,title:'Свободная игра',off:13,time:'11:00',place:'Airsoft Green Shelter, ул. Жангельдина',city:'Алматы',type:'Свободная',total:50,taken:18,price:4000,desc:'Лёгкий формат для новичков, прокат снаряжения на месте.'},
  {id:5,title:'Ночной патруль',off:20,time:'20:00',place:'KillHouse, ул. Ауэзова',city:'Алматы',type:'Сценарий',total:30,taken:12,price:7000,desc:'Ночная игра с фонарями и ИК-маркерами. Для опытных игроков.'},
  {id:6,title:'Командный турнир 5×5',off:27,time:'12:00',place:'Адреналин, пр. Абая',city:'Алматы',type:'CQB',total:40,taken:9,price:7500,desc:'Турнир команд 5×5 с призами от партнёров хаба.'}
];
const MON=['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
const WD=['вс','пн','вт','ср','чт','пт','сб'];
(function(){
  const base=new Date(); base.setHours(0,0,0,0);
  const taken=store.get('taken',{});
  GAMES.forEach(g=>{
    const d=new Date(base); d.setDate(d.getDate()+g.off);
    const hm=g.time.split(':'); d.setHours(+hm[0],+hm[1],0,0);
    g.dt=d; g.day=String(d.getDate()).padStart(2,'0'); g.mon=MON[d.getMonth()]; g.wd=WD[d.getDay()];
    if(taken[g.id]!=null) g.taken=taken[g.id];
  });
})();
const saveTaken=()=>store.set('taken',Object.fromEntries(GAMES.map(g=>[g.id,g.taken])));

const PRODUCTS=[
  {id:1,name:'Привод AEG M4A1 Tactical',cat:'Приводы',price:119900,ic:'fa-person-rifle',hue:95,hit:1,desc:'Металлический корпус, MOSFET, быстросъёмная пружина. Отличная база для тюнинга.'},
  {id:2,name:'Привод AK-74M Full Metal',cat:'Приводы',price:134900,ic:'fa-person-military-rifle',hue:25,desc:'Сталь и полимер, усиленный гирбокс, складной приклад.'},
  {id:3,name:'Пистолет GBB Glock 17',cat:'Приводы',price:79900,ic:'fa-gun',hue:210,desc:'Газовый блоу-бэк с реалистичной отдачей. Магазин на 25 шаров.'},
  {id:4,name:'Защитные очки с вентиляцией',cat:'Защита',price:14900,ic:'fa-eye',hue:190,hit:1,desc:'Баллистическая линза, антифог-покрытие и встроенный вентилятор.'},
  {id:5,name:'Сетчатая маска «Стальная»',cat:'Защита',price:9900,ic:'fa-head-side-mask',hue:0,desc:'Стальная сетка, мягкие накладки, регулируемые ремни.'},
  {id:6,name:'Шлем FAST Ops-Core',cat:'Защита',price:32900,ic:'fa-helmet-un',hue:130,desc:'Лёгкая реплика с рельсами, велкро-панелями и подвесной системой.'},
  {id:7,name:'Разгрузочный жилет Plate Carrier',cat:'Экипировка',price:38900,ic:'fa-vest-patches',hue:75,hit:1,desc:'MOLLE-панели, быстросброс, три подсумка под магазины в комплекте.'},
  {id:8,name:'Перчатки тактические',cat:'Экипировка',price:8900,ic:'fa-mitten',hue:35,desc:'Защита костяшек, сенсорные вставки на пальцах.'},
  {id:9,name:'Ботинки Tactical Pro',cat:'Экипировка',price:46900,ic:'fa-person-hiking',hue:45,desc:'Мембрана, усиленный носок, нескользящая подошва. Для жаркого лета и холодной зимы.'},
  {id:10,name:'Шары 0.25 г, 5000 шт.',cat:'Шары и газ',price:4900,ic:'fa-circle-dot',hue:55,desc:'Полированные био-шары высокой точности.'},
  {id:11,name:'Green Gas, баллон 1000 мл',cat:'Шары и газ',price:3900,ic:'fa-wind',hue:150,desc:'Газ с силиконовой смазкой для GBB-пистолетов и винтовок.'},
  {id:12,name:'Коллиматорный прицел Red Dot',cat:'Аксессуары',price:19900,ic:'fa-bullseye',hue:350,hit:1,desc:'11 уровней яркости, крепление на планку Picatinny.'},
  {id:13,name:'Рация Baofeng UV-5R',cat:'Аксессуары',price:14900,ic:'fa-tower-broadcast',hue:260,desc:'Двухдиапазонная рация, гарнитура и зарядный стакан в комплекте.'},
  {id:14,name:'Магазин Hi-Cap 300 шаров',cat:'Аксессуары',price:5400,ic:'fa-layer-group',hue:15,desc:'Бункерный магазин для M4-платформы, металлический корпус.'}
];
const TEAMS=[
  {id:1,name:'Снежные барсы',city:'Алматы',members:24,wins:41,rating:2480,ic:'fa-cat'},
  {id:2,name:'Алатау Рейнджерс',city:'Алматы',members:18,wins:35,rating:2310,ic:'fa-mountain'},
  {id:3,name:'Беркут',city:'Алматы',members:12,wins:28,rating:2105,ic:'fa-crow'},
  {id:4,name:'Номады',city:'Каскелен',members:16,wins:22,rating:1980,ic:'fa-horse'},
  {id:5,name:'Кок-Тобе',city:'Алматы',members:21,wins:19,rating:1840,ic:'fa-binoculars'},
  {id:6,name:'Медеу',city:'Талгар',members:9,wins:12,rating:1560,ic:'fa-snowflake'}
];
const FIELDS=[
  {id:1,name:'Кристалл',city:'Алматы, ул. Индустриальная, 13а',type:'CQB',price:6000,rating:4.8,x:30,y:30,about:'Страйкбольный клуб с лазертагом. Рядом остановка «Торетай», удобно добираться из любого района.'},
  {id:2,name:'Адреналин',city:'Алматы, пр. Абая, 191/1а',type:'CQB',price:6500,rating:4.6,x:52,y:70,about:'Страйкбол, пейнтбол, лазертаг и хардбол. В 350 метрах станция метро «Сайран».'},
  {id:3,name:'KillHouse',city:'Алматы, ул. Ауэзова, 3/5',type:'Промзона',price:5000,rating:4.2,x:36,y:54,about:'Модульная площадка на территории завода «Искер». Предварительная запись, 18+.'},
  {id:4,name:'Airsoft Green Shelter',city:'Алматы, ул. Жангельдина, 191а',type:'CQB',price:6000,rating:4.5,x:46,y:46,about:'Страйкбол, пейнтбол, лазертаг и хардбол в одном месте.'},
  {id:5,name:'Sparta',city:'с. Коксай, ул. Кожабекова, 9/1',type:'Открытый',price:7000,rating:4.4,x:84,y:20,about:'Открытая площадка 3100 м² у подножья гор, большой выбор арсенала, бесплатный мангал.'},
  {id:6,name:'Dot',city:'Алматы, ул. Кенесары хана, 73',type:'CQB',price:5500,rating:4.3,x:60,y:38,about:'Центральный клуб: страйкбол, пейнтбол и лазертаг для компаний и команд.'}
];
const LISTINGS0=[
  {id:1,title:'Привод VFC M4 Gen2, отличное состояние',price:95000,cat:'Приводы',city:'Алматы',seller:'Dmitry_K',phone:'+7 701 111-22-33'},
  {id:2,title:'Плитоноска + 6 подсумков (мультикам)',price:32000,cat:'Экипировка',city:'Алматы',seller:'Shadow',phone:'+7 702 222-33-44'},
  {id:3,title:'Шлем Ops-Core копия, размер L',price:18000,cat:'Защита',city:'Каскелен',seller:'Max',phone:'+7 705 333-44-55'},
  {id:4,title:'Оптика Holosun копия + крепление',price:14000,cat:'Аксессуары',city:'Алматы',seller:'Vlad_77',phone:'+7 707 444-55-66'},
  {id:5,title:'GBB Beretta M92, 2 магазина',price:62000,cat:'Приводы',city:'Талгар',seller:'Tau_Bear',phone:'+7 747 555-66-77'}
];
const MEDIA=[
  {t:'Операция «Алатау» — финал',k:'video',h:95},{t:'Рассвет в Коксае',k:'photo',h:30},{t:'Штурм в «Кристалле»',k:'photo',h:350},
  {t:'Обзор: M4A1 Tactical',k:'video',h:210},{t:'Команда «Беркут»',k:'photo',h:260},{t:'Зимний рейд 2025',k:'photo',h:190},
  {t:'Хайлайты октября',k:'video',h:140},{t:'Ночная игра в KillHouse',k:'photo',h:240}
];
const FORUM0=[
  {id:1,title:'Какой привод взять новичку до 120 000 ₸?',author:'Newbie_2026',tag:'Снаряжение',replies:[{a:'Dmitry_K',t:'Смотри в сторону M4 от Cyma или VFC — запчасти найдёшь в Алматы без проблем, ремонтопригодны.',l:12},{a:'Shadow',t:'Не экономь на защите: очки и маска важнее самого привода.',l:21}]},
  {id:2,title:'Ищем игроков в команду (Алматы)',author:'Снежные барсы',tag:'Команды',replies:[{a:'Vlad_77',t:'Какой возраст и график? Хочу присоединиться.',l:3}]},
  {id:3,title:'Отчёт: «Городской штурм» в «Кристалле» — как это было',author:'Max',tag:'Отчёты',replies:[]},
  {id:4,title:'Как правильно хронографить привод?',author:'Tau_Bear',tag:'Технический раздел',replies:[{a:'Alpha',t:'Шар 0.20 г, 5 замеров, берём среднее. Лимит — по правилам клуба.',l:8}]}
];
const PLAYERS=[
  {n:'Барс_Alpha',team:'Снежные барсы',pts:3120,g:96},{n:'Shadow',team:'Беркут',pts:2980,g:88},{n:'Dmitry_K',team:'Алатау Рейнджерс',pts:2745,g:81},
  {n:'Vlad_77',team:'Кок-Тобе',pts:2490,g:77},{n:'Max',team:'Номады',pts:2310,g:70},{n:'Tau_Bear',team:'Кок-Тобе',pts:2105,g:64},
  {n:'Сункар',team:'Медеу',pts:1890,g:58},{n:'Сокол',team:'Снежные барсы',pts:1760,g:55}
];
const RULES=[
  ['Защита обязательна','На игре обязательны защитные очки или полнолицевая маска. Снимать защиту в игровой зоне запрещено.'],
  ['Лимит энергии','Для AEG — до 1,5 Дж (около 120 м/с с шаром 0,20 г); для снайперских — до 3 Дж при минимальной дистанции 30 м.'],
  ['Честная игра','Попадание нужно признавать. Нечестная игра приводит к удалению с полигона без возврата стоимости.'],
  ['Безопасность и алкоголь','Алкоголь и любые запрещённые вещества на территории полигона не допускаются. Оружие вне игры — с пустым магазином и в чехле.'],
  ['Возраст игроков','Участники от 18 лет. С 14 лет — только в сопровождении взрослого и с письменного согласия, если это разрешено правилами клуба.'],
  ['Правила Барахолки','Запрещена продажа реального оружия и боеприпасов. Модерация вправе удалять объявления без предупреждения.']
];
const SECS=[
  ['shop','Магазин','Снаряжение и расходники','fa-store'],['games','Игры','Расписание и запись','fa-crosshairs'],
  ['teams','Команды','Найди своих в Алматы','fa-shield-halved'],['fields','Полигоны','Клубы Алматы и области','fa-location-dot'],
  ['market','Барахолка','Купля и продажа','fa-tags'],['media','Медиа','Фото и видео','fa-circle-play'],
  ['forum','Форум','Обсуждения','fa-comments'],['rating','Рейтинг','Лучшие игроки','fa-ranking-star'],
  ['rules','Правила','Безопасность прежде всего','fa-file-shield']
];
const TITLES=Object.fromEntries(SECS.map(s=>[s[0],s[1]]));
const ROUTES={'':'home','shop':'shop','games':'games','teams':'teams','fields':'fields','market':'market','media':'media','forum':'forum','rating':'rating','rules':'rules'};
const PROMOS={HUB10:{pc:10,label:'−10% на заказ'},START:{abs:3000,label:'−3 000 ₸'}};
const FREE_SHIP=60000, SHIP=2500;

/* ============ STATE ============ */
const S={
  user:store.get('user',null), cart:store.get('cart',{}), favs:store.get('favs',{}), promo:store.get('promo',null),
  orders:store.get('orders',[]), regs:store.get('regs',{}), joined:store.get('joined',{}), likes:store.get('likes',{}),
  teams:store.get('teams',TEAMS), listings:store.get('listings',LISTINGS0), forum:store.get('forum',FORUM0),
  theme:store.get('theme','dark')
};
const save=k=>store.set(k,S[k]);
let refresh=null, lastRoute=null, cdTimer=null, lbIndex=null, topicOpen=null, shopFav=false, shopCat='Все', qv={id:null,q:1};

/* ============ UI HELPERS ============ */
function toast(msg,ok){
  const t=document.createElement('div');
  t.className='toast'+(ok?' ok':'');
  t.innerHTML='<i class="fa-solid '+(ok?'fa-circle-check':'fa-circle-info')+'"></i><span></span>';
  t.lastChild.textContent=msg;
  $('#toasts').appendChild(t);
  setTimeout(()=>{t.style.opacity=0;t.style.transition='.3s';setTimeout(()=>t.remove(),300)},2600);
}
function openModal(html,cls){
  const m=$('#modal');
  m.className='modal'+(cls?' '+cls:'');
  m.innerHTML='<button class="x" data-act="close" aria-label="Закрыть"><i class="fa-solid fa-xmark"></i></button>'+html;
  $('#ov').classList.add('show');
  document.body.style.overflow='hidden';
  m.scrollTop=0;
  const f=$('input,select,textarea',m);
  if(f&&!cls)setTimeout(()=>f.focus(),50);
}
function closeModal(){
  $('#ov').classList.remove('show');
  document.body.style.overflow='';
  lbIndex=null;
}
function formModal({title,sub,fields,submit,onSubmit}){
  const fh=fields.map(f=>{
    let ctl;
    if(f.type==='select') ctl=`<select class="sel" name="${f.name}">${f.options.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`;
    else if(f.type==='textarea') ctl=`<textarea class="inp" name="${f.name}" placeholder="${esc(f.ph||'')}"></textarea>`;
    else ctl=`<input class="inp" name="${f.name}" type="${f.type||'text'}" placeholder="${esc(f.ph||'')}" value="${esc(f.value||'')}" autocomplete="off">`;
    return `<div class="field" data-f="${f.name}"><label>${f.label}</label>${ctl}<div class="em"></div></div>`;
  }).join('');
  openModal(`<h3>${title}</h3>${sub?`<p class="sub">${sub}</p>`:'<div style="height:14px"></div>'}<form novalidate>${fh}<button class="btn" type="submit">${submit}</button></form>`);
  const form=$('#modal form');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    let ok=true; const vals={};
    fields.forEach(f=>{
      const el=form.elements[f.name]; const v=el.value.trim(); vals[f.name]=v;
      const box=$(`[data-f="${f.name}"]`,form);
      let msg='';
      if(f.req!==false&&!v) msg='Заполните это поле';
      else if(f.min&&v.length<f.min) msg=`Минимум ${f.min} символов`;
      else if(f.re&&v&&!f.re.test(v)) msg=f.reMsg||'Неверный формат';
      box.classList.toggle('err',!!msg);
      $('.em',box).textContent=msg;
      if(msg) ok=false;
    });
    if(!ok){ const bad=$('.field.err input,.field.err textarea,.field.err select',form); bad&&bad.focus(); return; }
    if(onSubmit(vals)!==false) closeModal();
  });
  $$('input,textarea,select',form).forEach(i=>i.addEventListener('input',()=>i.closest('.field').classList.remove('err')));
}
function needLogin(msg){ toast(msg||'Сначала войдите в аккаунт'); loginModal(); return false; }
const rerender=()=>{ refresh?refresh():route(); };
function applyTheme(){
  document.documentElement.dataset.theme=S.theme;
  $('#themeBtn').innerHTML='<i class="fa-solid '+(S.theme==='dark'?'fa-sun':'fa-moon')+'"></i>';
}

/* ============ AUTH ============ */
function loginModal(){
  formModal({
    title:'Вход в хаб', sub:'Войдите или создайте аккаунт автоматически.', submit:'Войти <i class="fa-solid fa-arrow-right"></i>',
    fields:[
      {name:'nick',label:'Позывной',ph:'Например, Shadow',min:3},
      {name:'email',label:'Email',type:'email',ph:'you@gmail.com',re:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,reMsg:'Введите корректный email'},
      {name:'pass',label:'Пароль',type:'password',ph:'Не менее 6 символов',min:6}
    ],
    onSubmit:v=>{
      S.user={nick:v.nick,email:v.email};
      save('user'); updateUser();
      toast('Добро пожаловать, '+v.nick+'!',true);
      route();
    }
  });
}
function updateUser(){
  const b=$('#loginBtn');
  if(S.user){ b.innerHTML='<i class="fa-solid fa-user-check"></i><span>'+esc(S.user.nick)+'</span>'; b.dataset.act='profile'; }
  else{ b.innerHTML='<i class="fa-solid fa-user"></i><span>Войти</span>'; b.dataset.act='login'; }
}
const favCount=()=>Object.keys(S.favs).length;
function profileModal(){
  const my=GAMES.filter(g=>S.regs[g.id]);
  const teams=S.teams.filter(t=>S.joined[t.id]);
  openModal(`<div class="prof-top">
      <div class="ava big">${esc(S.user.nick[0].toUpperCase())}</div>
      <div style="min-width:0"><h3 style="margin:0">${esc(S.user.nick)}</h3><p class="sub" style="margin:0">${esc(S.user.email)}</p></div>
    </div>
    <div class="prof-stats">
      <div><b>${my.length}</b><span>игр</span></div><div><b>${S.orders.length}</b><span>заказов</span></div>
      <div><b>${teams.length}</b><span>команд</span></div><div><b>${favCount()}</b><span>избранное</span></div>
    </div>
    <h4>Мои записи на игры</h4>
    ${my.length?my.map(g=>`<div class="prow"><div><b>${esc(g.title)}</b><small>${g.day} ${g.mon}, ${g.wd} · ${g.time}</small></div><button class="btn-ghost btn-sm" data-act="unreg" data-id="${g.id}" data-back="profile">Отменить</button></div>`).join(''):'<p class="sub" style="margin:0">Вы пока не записаны ни на одну игру.</p>'}
    <h4>История заказов</h4>
    ${S.orders.length?S.orders.map(o=>`<div class="prow"><div><b>${esc(o.id)}</b><small>${esc(o.date)} · товаров: ${o.n}</small></div><span class="price">${fmt(o.total)}</span></div>`).join(''):'<p class="sub" style="margin:0">Заказов пока нет.</p>'}
    <button class="btn-ghost" style="width:100%;margin-top:20px" data-act="logout"><i class="fa-solid fa-right-from-bracket"></i> Выйти</button>`,'prof');
}

/* ============ FAVORITES ============ */
function updateFavBadge(){ const n=favCount(), b=$('#favBadge'); b.style.display=n?'grid':'none'; b.textContent=n; }
function toggleFav(id){
  const on=!S.favs[id];
  if(on) S.favs[id]=1; else delete S.favs[id];
  save('favs'); updateFavBadge();
  $$(`[data-act="fav"][data-id="${id}"]`).forEach(b=>{ b.classList.toggle('on',on); b.innerHTML=favIcon(on); });
  toast(on?'Добавлено в избранное':'Убрано из избранного',on);
  if(lastRoute==='shop'&&shopCat==='__fav'&&refresh) refresh();
}
const favIcon=on=>`<i class="fa-${on?'solid':'regular'} fa-heart"></i>`;
const favBtn=(id,cls='')=>`<button class="fav ${cls} ${S.favs[id]?'on':''}" data-act="fav" data-id="${id}" aria-label="Избранное">${favIcon(S.favs[id])}</button>`;

/* ============ CART ============ */
const cartCount=()=>Object.values(S.cart).reduce((a,b)=>a+b,0);
function cartCalc(){
  let sub=0;
  for(const id in S.cart){ const p=PRODUCTS.find(x=>x.id==id); if(p) sub+=p.price*S.cart[id]; }
  const pr=S.promo&&PROMOS[S.promo];
  const disc=pr?(pr.pc?Math.round(sub*pr.pc/100):Math.min(pr.abs,sub)):0;
  const ship=(sub===0||sub-disc>=FREE_SHIP)?0:SHIP;
  return {sub,disc,ship,total:sub-disc+ship};
}
function saveCart(){ save('cart'); renderCart(); }
function addToCart(id,q=1){
  S.cart[id]=(S.cart[id]||0)+q; saveCart();
  const b=$('#cartBadge'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  toast('Добавлено в корзину',true);
}
function renderCart(){
  const n=cartCount(), b=$('#cartBadge');
  b.style.display=n?'grid':'none'; b.textContent=n;
  const ids=Object.keys(S.cart);
  $('#cartItems').innerHTML = ids.length ? ids.map(id=>{
    const p=PRODUCTS.find(x=>x.id==id); if(!p) return '';
    const q=S.cart[id];
    return `<div class="ci">
      <div class="th tile-bg" style="--h:${p.hue}"><i class="fa-solid ${p.ic}"></i></div>
      <div class="nm">${esc(p.name)}<br>
        <div class="qty"><button data-act="dec" data-id="${id}" aria-label="Меньше">−</button><b>${q}</b><button data-act="inc" data-id="${id}" aria-label="Больше">+</button></div>
      </div>
      <div style="text-align:right">
        <span class="price" style="font-size:14px">${fmt(p.price*q)}</span><br>
        <button class="rm" data-act="rm" data-id="${id}" aria-label="Удалить"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`;
  }).join('') : '<div class="empty" style="margin-top:20px"><i class="fa-solid fa-bag-shopping"></i>Корзина пуста<br><a href="#/shop" data-act="cart-close" style="color:var(--acc);font-weight:700">Перейти в магазин →</a></div>';

  if(!ids.length){ $('#cartTotal').innerHTML=''; $('#cartTotal').style.display='none'; return; }
  $('#cartTotal').style.display='';
  const c=cartCalc(), base=c.sub-c.disc, leftShip=Math.max(0,FREE_SHIP-base);
  $('#cartTotal').innerHTML=`
    <div class="ship-t">${leftShip>0?`До бесплатной доставки осталось <b>${fmt(leftShip)}</b>`:'<b><i class="fa-solid fa-truck-fast"></i> Бесплатная доставка</b>'}</div>
    <div class="progress"><i style="width:${Math.min(100,Math.round(base/FREE_SHIP*100))}%"></i></div>
    ${S.promo&&PROMOS[S.promo]
      ? `<div class="promo-on"><span><i class="fa-solid fa-ticket"></i> ${esc(S.promo)} · ${PROMOS[S.promo].label}</span><button data-act="promo-rm" aria-label="Убрать промокод"><i class="fa-solid fa-xmark"></i></button></div>`
      : `<form class="promo" id="promoForm"><input class="inp" id="promoInp" placeholder="Промокод (HUB10)" aria-label="Промокод" autocomplete="off"><button class="btn-ghost btn-sm" type="submit">Применить</button></form>`}
    <div class="trow"><span>Товары</span><span>${fmt(c.sub)}</span></div>
    ${c.disc?`<div class="trow" style="color:var(--acc)"><span>Скидка</span><span>−${fmt(c.disc)}</span></div>`:''}
    <div class="trow"><span>Доставка</span><span>${c.ship?fmt(c.ship):'Бесплатно'}</span></div>
    <div class="trow sum"><span>Итого</span><span>${fmt(c.total)}</span></div>
    <button class="btn" style="width:100%" data-act="checkout">Оформить заказ <i class="fa-solid fa-arrow-right"></i></button>`;
}
function applyPromo(code){
  code=String(code||'').trim().toUpperCase();
  if(!code) return toast('Введите промокод');
  if(!PROMOS[code]) return toast('Промокод не найден');
  S.promo=code; save('promo'); renderCart();
  toast('Промокод '+code+' применён: '+PROMOS[code].label,true);
}
function cartOpen(){ renderCart(); $('#drawer').classList.add('show'); $('#scrim').classList.add('show'); $('#drawer').setAttribute('aria-hidden','false'); }
function cartClose(){ $('#drawer').classList.remove('show'); $('#scrim').classList.remove('show'); $('#drawer').setAttribute('aria-hidden','true'); }
function checkout(){
  if(!S.user) return needLogin('Войдите, чтобы оформить заказ');
  if(cartCount()===0) return toast('Корзина пуста');
  const c=cartCalc(), n=cartCount();
  formModal({
    title:'Оформление заказа', sub:'К оплате: <b style="color:var(--acc)">'+fmt(c.total)+'</b>'+(c.disc?' (скидка '+fmt(c.disc)+')':''), submit:'Подтвердить заказ',
    fields:[
      {name:'name',label:'Имя',min:2,value:S.user.nick},
      {name:'phone',label:'Телефон',ph:'+7 700 000-00-00',re:/^[\d\s+()-]{10,}$/,reMsg:'Введите корректный номер'},
      {name:'addr',label:'Адрес доставки',ph:'Алматы, улица, дом',min:5}
    ],
    onSubmit:()=>{
      const o={id:'SH-'+String(Date.now()).slice(-6),date:new Date().toLocaleDateString('ru-RU'),n,total:c.total};
      S.orders.unshift(o); save('orders');
      S.cart={}; S.promo=null; save('promo'); saveCart(); cartClose();
      toast('Заказ '+o.id+' оформлен! Менеджер свяжется с вами.',true);
    }
  });
}

/* ============ PRODUCT UI ============ */
function productCard(p){
  return `<article class="card">
    <div class="img tile-bg" style="--h:${p.hue}" data-act="qv" data-id="${p.id}">
      <i class="fa-solid ${p.ic}"></i><span class="tag">${p.cat}</span>
      ${p.hit?'<span class="pill acc hit"><i class="fa-solid fa-fire"></i> Хит</span>':''}
    </div>
    ${favBtn(p.id)}
    <div class="body">
      <h3 data-act="qv" data-id="${p.id}">${esc(p.name)}</h3>
      <div class="foot">
        <span class="price">${fmt(p.price)}</span>
        <button class="btn btn-sm" data-act="add" data-id="${p.id}"><i class="fa-solid fa-cart-plus"></i> В корзину</button>
      </div>
    </div>
  </article>`;
}
function miniProduct(p){
  return `<div class="mini">
    <button class="mini-ic tile-bg" style="--h:${p.hue}" data-act="qv" data-id="${p.id}" aria-label="${esc(p.name)}"><i class="fa-solid ${p.ic}"></i></button>
    <div class="mini-b"><h4 data-act="qv" data-id="${p.id}">${esc(p.name)}</h4><span class="price">${fmt(p.price)}</span></div>
    <button class="icon-btn sm" data-act="add" data-id="${p.id}" aria-label="В корзину"><i class="fa-solid fa-cart-plus"></i></button>
  </div>`;
}
function quickView(id){
  const p=PRODUCTS.find(x=>x.id==id); if(!p) return;
  qv={id:p.id,q:1};
  openModal(`<div class="qv">
    <div class="img tile-bg" style="--h:${p.hue}"><i class="fa-solid ${p.ic}"></i></div>
    <div>
      <span class="pill">${p.cat}</span> ${p.hit?'<span class="pill acc"><i class="fa-solid fa-fire"></i> Хит</span>':''}
      <h3 style="margin-top:12px">${esc(p.name)}</h3>
      <p class="sub" style="margin:0">${esc(p.desc)}</p>
      <div class="price" id="qvP">${fmt(p.price)}</div>
      <div class="qv-row">
        <div class="qty big"><button data-act="qv-dec" aria-label="Меньше">−</button><b id="qvQ">1</b><button data-act="qv-inc" aria-label="Больше">+</button></div>
        <button class="btn" data-act="qv-add"><i class="fa-solid fa-cart-plus"></i> В корзину</button>
        ${favBtn(p.id,'static')}
      </div>
      <p class="sub" style="margin:16px 0 0;font-size:14px"><i class="fa-solid fa-truck-fast" style="color:var(--acc)"></i> Бесплатная доставка от ${fmt(FREE_SHIP)}</p>
    </div>
  </div>`,'mid');
}
function qvUpd(){
  const p=PRODUCTS.find(x=>x.id==qv.id); if(!p) return;
  $('#qvQ').textContent=qv.q; $('#qvP').textContent=fmt(p.price*qv.q);
}

/* ============ VIEWS ============ */
const head=(k,t,em,sub,act='')=>`<div class="page-head"><div><div class="kicker">// ${k}</div><h2>${t} <em>${em}</em></h2><p>${sub}</p></div>${act}</div>`;
const searchBox=ph=>`<div class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input class="inp" id="q" placeholder="${ph}" aria-label="Поиск"></div>`;
const seatCls=l=>l<=0?'full':l<=5?'warn':'';

function gameRow(g){
  const left=g.total-g.taken;
  return `<button class="game-row" data-act="game-open" data-id="${g.id}">
    <div class="date"><b>${g.day}</b><span>${g.mon}</span></div>
    <div class="ginfo"><h4>${esc(g.title)}</h4><p>${g.wd}, ${g.time} · ${esc(g.place)}</p></div>
    <div class="seats ${seatCls(left)}">${S.regs[g.id]?'<i class="fa-solid fa-check"></i> Вы в игре':left>0?left+' мест':'Мест нет'}</div>
  </button>`;
}
function viewHome(){
  const next=GAMES[0];
  const stats=[[2800,'участников','+','fa-users'],[24,'команды','','fa-people-group'],[6,'полигонов','','fa-map-location-dot'],[14,'игр в месяц','','fa-calendar-check']];
  const tick=['Снаряжение и расходники','Игры каждую неделю','24 команды Алматы','6 полигонов','Барахолка игроков','Промокод HUB10 — −10%','Играй честно'];
  const tickHtml=tick.map(t=>`<span>${t}</span>`).join('');
  const avs=[['В',95],['S',200],['D',20],['M',280]];
  return `<div class="view">
    <section class="hero">
      <div class="hero-bg"></div>
      <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
      <div class="hero-copy">
        <div class="hud"><span class="live"></span>Страйкбол-хаб · Алматы</div>
        <h1>Твоя точка <span>сбора в Алматы.</span></h1>
        <p class="lead">Покупай снаряжение, находи игры на полигонах Алматы и области, собирай команду и общайся с сообществом — всё в одном месте.</p>
        <div class="cta">
          <a href="#/shop" class="btn btn-lg">В магазин <i class="fa-solid fa-arrow-right"></i></a>
          <a href="#/games" class="btn-ghost btn-lg"><i class="fa-solid fa-crosshairs"></i> Смотреть игры</a>
        </div>
        <div class="hero-users">
          <div class="avs">${avs.map(a=>`<span style="background:hsl(${a[1]},45%,34%)">${a[0]}</span>`).join('')}</div>
          <span><b>2 800+</b> алматинских игроков уже в хабе</span>
        </div>
      </div>
      <div class="hero-side">
        <div class="radar" aria-hidden="true">
          <div class="sweep"></div>
          <i class="blip" style="left:28%;top:34%;animation-delay:.4s"></i>
          <i class="blip" style="left:66%;top:24%;animation-delay:1.1s"></i>
          <i class="blip w" style="left:72%;top:62%;animation-delay:2.2s"></i>
          <i class="blip" style="left:38%;top:72%;animation-delay:3s"></i>
          <i class="blip" style="left:52%;top:46%;animation-delay:1.8s"></i>
        </div>
        <div class="cd-card">
          <small>Ближайшая игра</small>
          <h4>${esc(next.title)}</h4>
          <p>${next.day} ${next.mon}, ${next.wd} · ${next.time} · ${esc(next.place)}</p>
          <div class="cd" id="cd"><div><b>00</b><span>дн</span></div><div><b>00</b><span>час</span></div><div><b>00</b><span>мин</span></div><div><b>00</b><span>сек</span></div></div>
          <button class="btn btn-sm" data-act="game-open" data-id="${next.id}">${S.regs[next.id]?'<i class="fa-solid fa-check"></i> Вы записаны':'Записаться'}</button>
        </div>
      </div>
    </section>

    <div class="ticker" aria-hidden="true"><div class="track">${tickHtml+tickHtml}</div></div>

    <section class="stats">
      ${stats.map(s=>`<div class="stat"><i class="fa-solid ${s[3]}"></i><div><div class="n"><span data-count="${s[0]}" data-suf="${s[2]}">0</span></div><div class="l">${s[1]}</div></div></div>`).join('')}
    </section>

    <div class="sec-title"><h2>Разделы <em>хаба</em></h2></div>
    <section class="bento">
      ${SECS.filter(s=>s[0]!=='games').map((s,i)=>`<a class="sec-card ${i===0?'feat':''}" href="#/${s[0]}">
        <i class="fa-solid fa-arrow-right arr"></i>
        <div class="ic"><i class="fa-solid ${s[3]}"></i></div>
        <h3>${s[1]}</h3><p>${s[2]}</p>
      </a>`).join('')}
    </section>

    <div class="cols">
      <section class="panel">
        <div class="ph"><h2>Ближайшие игры</h2><a class="more" href="#/games">Все <i class="fa-solid fa-arrow-right"></i></a></div>
        ${GAMES.slice(0,4).map(gameRow).join('')}
      </section>
      <section class="panel">
        <div class="ph"><h2>Хиты магазина</h2><a class="more" href="#/shop">Каталог <i class="fa-solid fa-arrow-right"></i></a></div>
        <div class="minis">${PRODUCTS.filter(p=>p.hit).map(miniProduct).join('')}</div>
        <div class="promo-banner">
          <div><b>HUB10</b><p>Скидка 10% на заказ в магазине</p></div>
          <button class="btn btn-sm" data-act="promo-quick"><i class="fa-solid fa-ticket"></i> ${S.promo==='HUB10'?'Применён':'Применить'}</button>
        </div>
      </section>
    </div>
  </div>`;
}
function mountHome(){
  animateCounts();
  const g=GAMES[0];
  const tick=()=>{
    const el=$('#cd'); if(!el){ clearInterval(cdTimer); return; }
    let s=Math.max(0,Math.floor((g.dt-Date.now())/1000));
    const d=Math.floor(s/86400); s%=86400; const h=Math.floor(s/3600); s%=3600; const m=Math.floor(s/60); s%=60;
    [d,h,m,s].forEach((v,i)=>{ el.children[i].firstElementChild.textContent=String(v).padStart(2,'0'); });
  };
  tick(); cdTimer=setInterval(tick,1000);
}

function viewShop(){
  const cats=['Все',...new Set(PRODUCTS.map(p=>p.cat))];
  return `<div class="view">
    ${head('магазин','Снаряжение','и расходники','Приводы, защита, экипировка. Доставка по Алматы и всему Казахстану.')}
    <div class="toolbar">
      ${searchBox('Поиск по товарам…')}
      <select class="sel" id="sort" aria-label="Сортировка"><option value="pop">Сначала популярные</option><option value="asc">Цена ↑</option><option value="desc">Цена ↓</option></select>
    </div>
    <div class="chips" id="chips" style="margin-bottom:18px">
      ${cats.map(c=>`<button class="chip" data-cat="${c}">${c}</button>`).join('')}
      <button class="chip" data-cat="__fav"><i class="fa-solid fa-heart"></i> Избранное</button>
    </div>
    <div class="cards" id="list"></div>
  </div>`;
}
function mountShop(){
  shopCat=shopFav?'__fav':'Все'; shopFav=false;
  const mark=()=>$$('.chip',$('#chips')).forEach(c=>c.classList.toggle('on',c.dataset.cat===shopCat));
  const upd=()=>{
    const q=$('#q').value.toLowerCase(), s=$('#sort').value;
    let arr=PRODUCTS.filter(p=>(shopCat==='Все'||(shopCat==='__fav'?S.favs[p.id]:p.cat===shopCat))&&p.name.toLowerCase().includes(q));
    if(s==='asc') arr.sort((a,b)=>a.price-b.price);
    else if(s==='desc') arr.sort((a,b)=>b.price-a.price);
    else arr.sort((a,b)=>(b.hit||0)-(a.hit||0));
    $('#list').innerHTML = arr.length ? arr.map(productCard).join('')
      : `<div class="empty"><i class="fa-solid ${shopCat==='__fav'?'fa-heart-crack':'fa-magnifying-glass'}"></i>${shopCat==='__fav'?'В избранном пока пусто — отмечайте товары сердечком':'Ничего не найдено'}</div>`;
  };
  $('#q').oninput=upd; $('#sort').onchange=upd;
  $('#chips').onclick=e=>{ const b=e.target.closest('.chip'); if(!b)return; shopCat=b.dataset.cat; mark(); upd(); };
  mark(); upd(); refresh=upd;
}

function viewGames(){
  const types=['Все',...new Set(GAMES.map(g=>g.type))];
  return `<div class="view">
    ${head('игры','Расписание','игр','Записывайся на ближайшие игры в Алматы и области')}
    <div class="toolbar">
      <div class="chips" id="chips">
        ${types.map((c,i)=>`<button class="chip ${i?'':'on'}" data-cat="${c}">${c}</button>`).join('')}
        <button class="chip" data-cat="__my"><i class="fa-solid fa-user-check"></i> Мои записи</button>
      </div>
      <select class="sel" id="city" style="margin-left:auto" aria-label="Город"><option>Все города</option>${[...new Set(GAMES.map(g=>g.city))].map(c=>`<option>${c}</option>`).join('')}</select>
    </div>
    <div class="cards" id="list" style="grid-template-columns:repeat(auto-fill,minmax(290px,1fr))"></div>
  </div>`;
}
function mountGames(){
  let t='Все';
  const upd=()=>{
    const c=$('#city').value;
    const arr=GAMES.filter(g=>(t==='Все'||(t==='__my'?S.regs[g.id]:g.type===t))&&(c==='Все города'||g.city===c));
    $('#list').innerHTML = arr.length ? arr.map(g=>{
      const left=g.total-g.taken, pc=Math.round(g.taken/g.total*100), reg=S.regs[g.id];
      return `<article class="card"><div class="body" style="gap:10px">
        <div style="display:flex;gap:14px;align-items:center">
          <div class="date"><b>${g.day}</b><span>${g.mon}</span></div>
          <div style="min-width:0"><span class="pill">${g.type}</span><h3 style="margin-top:6px" data-act="game-open" data-id="${g.id}">${esc(g.title)}</h3></div>
        </div>
        <div class="meta"><i class="fa-regular fa-clock"></i> ${g.wd}, ${g.time} &nbsp;·&nbsp; <i class="fa-solid fa-location-dot"></i> ${esc(g.place)}, ${g.city}</div>
        <div class="progress"><i style="width:${pc}%"></i></div>
        <div class="meta" style="display:flex;justify-content:space-between"><span>${left>0?`Осталось ${left} из ${g.total} мест`:'Мест нет'}</span>${left>0&&left<=5?'<span style="color:var(--warn);font-weight:700">Почти заполнено</span>':''}</div>
        <div class="foot">
          <span class="price">${fmt(g.price)}</span>
          ${reg
            ? `<button class="btn-ghost btn-sm on" data-act="unreg" data-id="${g.id}" title="Нажмите, чтобы отменить"><i class="fa-solid fa-check"></i> Вы записаны</button>`
            : `<button class="btn btn-sm" ${left<=0?'disabled':''} data-act="reg" data-id="${g.id}">Записаться</button>`}
        </div>
      </div></article>`;
    }).join('') : `<div class="empty"><i class="fa-solid fa-calendar-xmark"></i>${t==='__my'?'Вы пока не записаны ни на одну игру':'Игр по выбранным фильтрам нет'}</div>`;
  };
  $('#chips').onclick=e=>{ const b=e.target.closest('.chip'); if(!b)return; t=b.dataset.cat; $$('.chip',$('#chips')).forEach(c=>c.classList.toggle('on',c===b)); upd(); };
  $('#city').onchange=upd; upd(); refresh=upd;
}
function gameDetail(id){
  const g=GAMES.find(x=>x.id==id); if(!g) return;
  const left=g.total-g.taken, reg=S.regs[g.id];
  openModal(`<span class="pill acc">${g.type}</span> ${reg?'<span class="pill ok"><i class="fa-solid fa-check"></i> Вы записаны</span>':''}
    <h3 style="margin-top:12px">${esc(g.title)}</h3>
    <p class="sub">${g.day} ${g.mon}, ${g.wd} · ${g.time} · ${esc(g.place)}, ${g.city}</p>
    <p style="margin-bottom:16px">${esc(g.desc)}</p>
    <div class="progress"><i style="width:${Math.round(g.taken/g.total*100)}%"></i></div>
    <p class="sub" style="margin-top:6px">${left>0?'Свободно мест: '+left+' из '+g.total:'Мест нет'} · Взнос <b style="color:var(--text)">${fmt(g.price)}</b></p>
    ${reg
      ? `<button class="btn-ghost" style="width:100%" data-act="unreg" data-id="${g.id}"><i class="fa-solid fa-xmark"></i> Отменить запись</button>`
      : `<button class="btn" style="width:100%" ${left<=0?'disabled':''} data-act="reg" data-id="${g.id}">Записаться</button>`}`,'det');
}
function regGame(id){
  if(!S.user) return needLogin('Войдите, чтобы записаться на игру');
  const g=GAMES.find(x=>x.id==id); if(!g) return;
  if(S.regs[id]) return toast('Вы уже записаны');
  if(g.total-g.taken<=0) return toast('Мест нет');
  formModal({
    title:'Запись на игру', sub:`${esc(g.title)} · ${g.day} ${g.mon}, ${g.time}`, submit:'Подтвердить запись',
    fields:[
      {name:'name',label:'Имя и позывной',min:2,value:S.user.nick},
      {name:'phone',label:'Телефон',ph:'+7 700 000-00-00',re:/^[\d\s+()-]{10,}$/,reMsg:'Введите корректный номер'},
      {name:'role',label:'Роль',type:'select',options:['Штурмовик','Снайпер','Поддержка','Медик'],req:false}
    ],
    onSubmit:()=>{
      g.taken++; S.regs[id]=1; saveTaken(); save('regs');
      toast('Вы записаны на «'+g.title+'»',true);
      rerender();
    }
  });
}

function viewTeams(){
  return `<div class="view">
    ${head('команды','Найди','своих','Вступай в команду или создай свою в Алматы','<button class="btn btn-sm" data-act="new-team"><i class="fa-solid fa-plus"></i> Создать команду</button>')}
    <div class="toolbar">${searchBox('Поиск по названию или городу…')}</div>
    <div class="cards" id="list"></div>
  </div>`;
}
function mountTeams(){
  const upd=()=>{
    const q=$('#q').value.toLowerCase();
    const arr=[...S.teams].filter(t=>(t.name+' '+t.city).toLowerCase().includes(q)).sort((a,b)=>b.rating-a.rating);
    $('#list').innerHTML = arr.length ? arr.map(t=>{
      const j=S.joined[t.id];
      return `<article class="card">
        <div class="img tile-bg" style="height:110px;cursor:default;--h:${(t.id*53)%360}"><i class="fa-solid ${t.ic||'fa-shield-halved'}"></i></div>
        <div class="body">
          <h3>${esc(t.name)}</h3>
          <div class="meta"><i class="fa-solid fa-location-dot"></i> ${esc(t.city)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <span class="pill"><i class="fa-solid fa-users"></i> ${t.members+(j?1:0)}</span>
            <span class="pill"><i class="fa-solid fa-trophy"></i> ${t.wins} побед</span>
            <span class="pill ok"><i class="fa-solid fa-bolt"></i> ${t.rating}</span>
          </div>
          <div class="foot">
            <span></span>
            <button class="${j?'btn-ghost on':'btn'} btn-sm" data-act="join" data-id="${t.id}">${j?'<i class="fa-solid fa-check"></i> В команде':'Вступить'}</button>
          </div>
        </div>
      </article>`;
    }).join('') : '<div class="empty"><i class="fa-solid fa-people-group"></i>Команды не найдены</div>';
  };
  $('#q').oninput=upd; upd(); refresh=upd;
}

function viewFields(){
  return `<div class="view">
    ${head('полигоны','Карта','площадок','Клубы и полигоны Алматы и области. Нажмите на метку, чтобы увидеть детали')}
    <div class="mapbox" id="map">
      ${FIELDS.map(f=>`<button class="pin" style="left:${f.x}%;top:${f.y}%" data-act="pin" data-id="${f.id}" aria-label="${esc(f.name)}"><i class="fa-solid fa-location-dot"></i><span>${esc(f.name)}</span></button>`).join('')}
    </div>
    <div class="toolbar"><div class="chips" id="chips">${['Все','CQB','Промзона','Открытый'].map((c,i)=>`<button class="chip ${i?'':'on'}" data-cat="${c}">${c}</button>`).join('')}</div></div>
    <div class="cards" id="list"></div>
  </div>`;
}
function mountFields(){
  let t='Все';
  const upd=()=>{
    const arr=FIELDS.filter(f=>t==='Все'||f.type===t);
    $('#list').innerHTML = arr.map(f=>{
      const gc=GAMES.filter(g=>g.place.includes(f.name)).length;
      return `<article class="card" id="f${f.id}"><div class="body">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <span class="pill">${f.type}</span>
          <span style="color:#f5b82e;font-weight:800"><i class="fa-solid fa-star"></i> ${f.rating}</span>
        </div>
        <h3>${esc(f.name)}</h3>
        <div class="meta"><i class="fa-solid fa-location-dot"></i> ${f.city}${gc?` &nbsp;·&nbsp; <a href="#/games" style="color:var(--acc);font-weight:700">игр в расписании: ${gc}</a>`:''}</div>
        <p class="meta">${esc(f.about)}</p>
        <div class="foot">
          <span class="price">${fmt(f.price)}<small> / игра</small></span>
          <button class="btn-ghost btn-sm" data-act="route-field" data-id="${f.id}"><i class="fa-solid fa-route"></i> Маршрут</button>
        </div>
      </div></article>`;
    }).join('') || '<div class="empty">Нет полигонов</div>';
    $$('.pin').forEach(p=>p.style.display=(t==='Все'||FIELDS.find(f=>f.id==p.dataset.id).type===t)?'':'none');
  };
  $('#chips').onclick=e=>{ const b=e.target.closest('.chip'); if(!b)return; t=b.dataset.cat; $$('.chip',$('#chips')).forEach(c=>c.classList.toggle('on',c===b)); upd(); };
  upd();
}

function viewMarket(){
  return `<div class="view">
    ${head('барахолка','Купля','и продажа','Объявления от игроков. Продажа настоящего оружия запрещена.','<button class="btn btn-sm" data-act="new-listing"><i class="fa-solid fa-plus"></i> Подать объявление</button>')}
    <div class="toolbar">
      ${searchBox('Поиск объявлений…')}
      <select class="sel" id="cat" aria-label="Категория"><option>Все категории</option>${['Приводы','Защита','Экипировка','Аксессуары'].map(c=>`<option>${c}</option>`).join('')}</select>
      <select class="sel" id="msort" aria-label="Сортировка"><option value="new">Сначала новые</option><option value="asc">Дешевле</option><option value="desc">Дороже</option></select>
    </div>
    <div class="cards" id="list"></div>
  </div>`;
}
function mountMarket(){
  const upd=()=>{
    const q=$('#q').value.toLowerCase(), c=$('#cat').value, s=$('#msort').value;
    const arr=S.listings.filter(l=>(c==='Все категории'||l.cat===c)&&l.title.toLowerCase().includes(q));
    if(s==='asc') arr.sort((a,b)=>a.price-b.price); else if(s==='desc') arr.sort((a,b)=>b.price-a.price);
    $('#list').innerHTML = arr.length ? arr.map(l=>`<article class="card"><div class="body">
      <div style="display:flex;justify-content:space-between;gap:8px">
        <span class="pill">${esc(l.cat)}</span>${l.own?'<span class="pill ok">Моё</span>':''}
      </div>
      <h3>${esc(l.title)}</h3>
      <div class="meta"><i class="fa-solid fa-user"></i> ${esc(l.seller)} &nbsp;·&nbsp; <i class="fa-solid fa-location-dot"></i> ${esc(l.city)}</div>
      <div class="foot">
        <span class="price">${fmt(l.price)}</span>
        <div style="display:flex;gap:6px">
          ${l.own?`<button class="btn-ghost btn-sm" data-act="del-listing" data-id="${l.id}" aria-label="Удалить"><i class="fa-solid fa-trash"></i></button>`:''}
          <button class="btn btn-sm" data-act="contact" data-id="${l.id}">Связаться</button>
        </div>
      </div>
    </div></article>`).join('') : '<div class="empty"><i class="fa-solid fa-tags"></i>Объявлений не найдено</div>';
  };
  $('#q').oninput=upd; $('#cat').onchange=upd; $('#msort').onchange=upd; upd(); refresh=upd;
}

function viewMedia(){
  return `<div class="view">
    ${head('медиа','Фото','и видео','Лучшие моменты с игр')}
    <div class="toolbar"><div class="chips" id="chips">${[['all','Всё'],['photo','Фото'],['video','Видео']].map((c,i)=>`<button class="chip ${i?'':'on'}" data-cat="${c[0]}">${c[1]}</button>`).join('')}</div></div>
    <div class="mgrid" id="list"></div>
  </div>`;
}
function mountMedia(){
  let t='all';
  const upd=()=>{
    $('#list').innerHTML = MEDIA.map((m,i)=>({m,i})).filter(x=>t==='all'||x.m.k===t)
      .map(({m,i})=>`<button class="mtile tile-bg" data-act="media-open" data-id="${i}" style="--h:${m.h}">
        <span class="kind">${m.k==='video'?'видео':'фото'}</span>
        <i class="fa-solid ${m.k==='video'?'fa-circle-play':'fa-image'}"></i>
        <div class="cap">${esc(m.t)}</div>
      </button>`).join('');
  };
  $('#chips').onclick=e=>{ const b=e.target.closest('.chip'); if(!b)return; t=b.dataset.cat; $$('.chip',$('#chips')).forEach(c=>c.classList.toggle('on',c===b)); upd(); };
  upd();
}
function lightbox(i){
  const idx=(i+MEDIA.length)%MEDIA.length;
  const m=MEDIA[idx];
  openModal(`<h3>${esc(m.t)}</h3>
    <p class="sub">${m.k==='video'?'Видео':'Фото'} · ${idx+1} из ${MEDIA.length} · листайте стрелками ← →</p>
    <div class="lb-body tile-bg" style="--h:${m.h}">
      <i class="fa-solid ${m.k==='video'?'fa-circle-play':'fa-image'}"></i>
      <button class="lb-nav" style="left:12px" data-act="lb-prev" aria-label="Назад"><i class="fa-solid fa-chevron-left"></i></button>
      <button class="lb-nav" style="right:12px" data-act="lb-next" aria-label="Вперёд"><i class="fa-solid fa-chevron-right"></i></button>
    </div>`,'wide');
  lbIndex=idx;
}

function viewForum(){
  if(topicOpen){
    const t=S.forum.find(x=>x.id==topicOpen);
    if(t) return `<div class="view">
      <button class="btn-ghost btn-sm" data-act="forum-back" style="margin-bottom:16px"><i class="fa-solid fa-arrow-left"></i> К темам</button>
      <div class="page-head"><div><span class="pill acc">${esc(t.tag)}</span><h2 style="font-size:clamp(20px,3vw,30px);margin-top:12px;text-transform:none">${esc(t.title)}</h2></div></div>
      <div class="msg"><div class="ava">${esc(t.author[0].toUpperCase())}</div><div><b>${esc(t.author)}</b><small>автор темы</small><p style="color:var(--muted)">Ответов: ${t.replies.length}</p></div></div>
      ${t.replies.map((r,i)=>{
        const on=S.likes[t.id+':'+i];
        return `<div class="msg"><div class="ava">${esc(r.a[0].toUpperCase())}</div><div><b>${esc(r.a)}</b><p>${esc(r.t)}</p>
          <button class="like ${on?'on':''}" data-act="like" data-id="${i}" data-base="${r.l||0}"><i class="fa-${on?'solid':'regular'} fa-thumbs-up"></i><span>${(r.l||0)+(on?1:0)}</span></button></div></div>`;
      }).join('')}
      <form id="rf" style="margin-top:18px" novalidate>
        <div class="field"><label>Ваш ответ</label><textarea class="inp" id="rt" style="background:var(--panel)" placeholder="Напишите сообщение…"></textarea><div class="em">Введите сообщение</div></div>
        <button class="btn btn-sm" type="submit"><i class="fa-solid fa-paper-plane"></i> Отправить</button>
      </form>
    </div>`;
    topicOpen=null;
  }
  return `<div class="view">
    ${head('форум','Обсуждения','сообщества','Вопросы, отчёты и общение','<button class="btn btn-sm" data-act="forum-new"><i class="fa-solid fa-plus"></i> Новая тема</button>')}
    <div class="toolbar">
      ${searchBox('Поиск по темам…')}
      <select class="sel" id="fsort" aria-label="Сортировка"><option value="new">Сначала новые</option><option value="pop">По числу ответов</option></select>
    </div>
    <div id="list"></div>
  </div>`;
}
function mountForum(){
  if(topicOpen){
    const f=$('#rf'); if(!f) return;
    f.onsubmit=e=>{
      e.preventDefault();
      if(!S.user) return needLogin('Войдите, чтобы отвечать');
      const v=$('#rt').value.trim(), box=$('#rt').closest('.field');
      if(!v){ box.classList.add('err'); return; }
      S.forum.find(x=>x.id==topicOpen).replies.push({a:S.user.nick,t:v,l:0});
      save('forum'); toast('Ответ опубликован',true); route();
    };
    $('#rt').oninput=()=>$('#rt').closest('.field').classList.remove('err');
    return;
  }
  const upd=()=>{
    const q=$('#q').value.toLowerCase();
    const arr=S.forum.filter(t=>t.title.toLowerCase().includes(q));
    if($('#fsort').value==='pop') arr.sort((a,b)=>b.replies.length-a.replies.length);
    $('#list').innerHTML = arr.length ? arr.map(t=>`<div class="topic" role="button" tabindex="0" data-act="forum-open" data-id="${t.id}">
      <div class="ava">${esc(t.author[0].toUpperCase())}</div>
      <div style="min-width:0;flex:1"><h3>${esc(t.title)}</h3><div class="tmeta">${esc(t.author)} <span class="pill">${esc(t.tag)}</span></div></div>
      <div class="cnt">${t.replies.length}<small>ответов</small></div>
    </div>`).join('') : '<div class="empty"><i class="fa-solid fa-comments"></i>Тем не найдено</div>';
  };
  $('#q').oninput=upd; $('#fsort').onchange=upd; upd();
}

function viewRating(){
  return `<div class="view">
    ${head('рейтинг','Лучшие','из лучших','Очки начисляются за участие и победы в играх')}
    <div class="toolbar"><div class="chips" id="chips"><button class="chip on" data-cat="p">Игроки</button><button class="chip" data-cat="t">Команды</button></div></div>
    <div class="tblwrap" id="list"></div>
  </div>`;
}
function mountRating(){
  const upd=t=>{
    $('#list').innerHTML = t==='p'
      ? `<table class="tbl"><thead><tr><th>#</th><th>Игрок</th><th>Команда</th><th>Игр</th><th>Очки</th></tr></thead><tbody>${PLAYERS.map((p,i)=>`<tr><td><span class="rk">${i+1}</span></td><td><b>${esc(p.n)}</b></td><td>${esc(p.team)}</td><td>${p.g}</td><td><span class="pts">${p.pts}</span></td></tr>`).join('')}</tbody></table>`
      : `<table class="tbl"><thead><tr><th>#</th><th>Команда</th><th>Город</th><th>Побед</th><th>Очки</th></tr></thead><tbody>${[...S.teams].sort((a,b)=>b.rating-a.rating).map((p,i)=>`<tr><td><span class="rk">${i+1}</span></td><td><b>${esc(p.name)}</b>${S.joined[p.id]?' <span class="pill ok">моя</span>':''}</td><td>${esc(p.city)}</td><td>${p.wins}</td><td><span class="pts">${p.rating}</span></td></tr>`).join('')}</tbody></table>`;
  };
  $('#chips').onclick=e=>{ const b=e.target.closest('.chip'); if(!b)return; $$('.chip',$('#chips')).forEach(c=>c.classList.toggle('on',c===b)); upd(b.dataset.cat); };
  upd('p');
}

function viewRules(){
  return `<div class="view">
    ${head('правила','Безопасность','прежде всего','Обязательны для всех участников хаба и игр')}
    <div style="max-width:860px">${RULES.map((r,i)=>`<div class="acc">
      <button data-act="acc" aria-expanded="false"><span><span class="num">0${i+1}</span>${r[0]}</span><i class="fa-solid fa-chevron-down"></i></button>
      <div class="ab"><div>${r[1]}</div></div>
    </div>`).join('')}</div>
  </div>`;
}

const VIEWS={
  home:[viewHome,mountHome], shop:[viewShop,mountShop], games:[viewGames,mountGames],
  teams:[viewTeams,mountTeams], fields:[viewFields,mountFields], market:[viewMarket,mountMarket],
  media:[viewMedia,mountMedia], forum:[viewForum,mountForum], rating:[viewRating,mountRating], rules:[viewRules,null]
};

function animateCounts(){
  $$('[data-count]').forEach(el=>{
    const end=+el.dataset.count, suf=el.dataset.suf, t0=performance.now(), d=1300;
    const step=t=>{
      const p=Math.min(Math.max((t-t0)/d,0),1);
      const v=Math.round(end*(1-Math.pow(1-p,3)));
      el.textContent=v.toLocaleString('ru-RU')+(p===1?suf:'');
      if(p<1&&el.isConnected) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ============ ROUTER ============ */
function route(){
  const h=(location.hash.replace(/^#\/?/,'')||'').split('/')[0];
  const name=ROUTES[h]!==undefined?ROUTES[h]:'home';
  if(lastRoute!==name){ topicOpen=null; window.scrollTo({top:0,behavior:'instant'}); }
  lastRoute=name; refresh=null; clearInterval(cdTimer);
  const [v,m]=VIEWS[name];
  $('#app').innerHTML=v();
  if(m)m();
  $$('#nav a,#tabbar a').forEach(a=>a.classList.toggle('active',a.dataset.r===name));
  document.title=(TITLES[name]?TITLES[name]+' — ':'')+'СТРАЙБОЛ ХАБ';
}
window.addEventListener('hashchange',()=>{ closeModal(); cartClose(); route(); });

/* ============ EVENTS ============ */
document.addEventListener('click',e=>{
  if(e.target===$('#ov')){ closeModal(); return; }
  if(e.target===$('#scrim')){ cartClose(); return; }
  const el=e.target.closest('[data-act]'); if(!el) return;
  const a=el.dataset.act, id=el.dataset.id;

  switch(a){
    case'theme':
      S.theme=S.theme==='dark'?'light':'dark'; save('theme'); applyTheme();
      toast(S.theme==='dark'?'Тёмная тема':'Светлая тема',true); break;
    case'top': window.scrollTo({top:0,behavior:'smooth'}); break;
    case'menu':
      openModal(`<h3>Меню</h3><div style="height:12px"></div><div class="menu-grid">
        <a href="#/" data-act="close"><i class="fa-solid fa-house"></i>Главная</a>
        ${SECS.map(s=>`<a href="#/${s[0]}" data-act="close"><i class="fa-solid ${s[3]}"></i>${s[1]}</a>`).join('')}
      </div>`,'menu'); break;
    case'login': loginModal(); break;
    case'profile': profileModal(); break;
    case'logout':
      S.user=null; save('user'); updateUser(); closeModal(); toast('Вы вышли из аккаунта'); break;
    case'close': closeModal(); break;
    case'cart-open': cartOpen(); break;
    case'cart-close': cartClose(); break;
    case'add': addToCart(id); break;
    case'inc': S.cart[id]++; saveCart(); break;
    case'dec': if(--S.cart[id]<=0) delete S.cart[id]; saveCart(); break;
    case'rm': delete S.cart[id]; saveCart(); break;
    case'checkout': checkout(); break;
    case'promo-rm': S.promo=null; save('promo'); renderCart(); toast('Промокод убран'); break;
    case'promo-quick':
      if(S.promo==='HUB10'){ toast('Промокод HUB10 уже применён',true); }
      else applyPromo('HUB10');
      el.innerHTML='<i class="fa-solid fa-ticket"></i> Применён'; break;
    case'fav': toggleFav(id); break;
    case'fav-open':
      shopFav=true;
      if(lastRoute==='shop') route(); else location.hash='#/shop';
      break;
    case'qv': quickView(id); break;
    case'qv-inc': qv.q=Math.min(99,qv.q+1); qvUpd(); break;
    case'qv-dec': qv.q=Math.max(1,qv.q-1); qvUpd(); break;
    case'qv-add': addToCart(qv.id,qv.q); closeModal(); break;
    case'game-open': gameDetail(id); break;
    case'reg': regGame(id); break;
    case'unreg':{
      const g=GAMES.find(x=>x.id==id); if(!g||!S.regs[id]) break;
      delete S.regs[id]; g.taken=Math.max(0,g.taken-1);
      saveTaken(); save('regs');
      toast('Запись на «'+g.title+'» отменена');
      rerender();
      if(el.dataset.back==='profile') profileModal();
      else if($('#ov').classList.contains('show')) closeModal();
      break;
    }
    case'join':{
      if(!S.user) return needLogin('Войдите, чтобы вступить в команду');
      const t=S.teams.find(x=>x.id==id); if(!t) break;
      if(S.joined[id]){ delete S.joined[id]; toast('Вы покинули «'+t.name+'»'); }
      else { S.joined[id]=1; toast('Вы вступили в «'+t.name+'»',true); }
      save('joined'); rerender();
      break;
    }
    case'new-team':{
      if(!S.user) return needLogin();
      formModal({title:'Создать команду',submit:'Создать',fields:[{name:'name',label:'Название',min:3},{name:'city',label:'Город',min:2}],
        onSubmit:v=>{
          const t={id:Date.now(),name:v.name,city:v.city,members:0,wins:0,rating:1000,ic:['fa-paw','fa-bolt','fa-fire','fa-skull','fa-star'][Date.now()%5]};
          S.teams.push(t); S.joined[t.id]=1; save('teams'); save('joined');
          toast('Команда создана, вы — капитан',true); rerender();
        }});
      break;
    }
    case'pin':{
      $$('.pin').forEach(p=>p.classList.toggle('on',p===el));
      $$('.card.hl').forEach(c=>c.classList.remove('hl'));
      const c=$('#f'+id);
      if(c){ c.classList.add('hl'); c.scrollIntoView({behavior:'smooth',block:'center'}); }
      break;
    }
    case'route-field':{
      const f=FIELDS.find(x=>x.id==id);
      window.open('https://2gis.kz/almaty/search/'+encodeURIComponent(f.name+' '+f.city),'_blank','noopener');
      break;
    }
    case'new-listing':{
      if(!S.user) return needLogin();
      formModal({title:'Новое объявление',submit:'Опубликовать',fields:[
        {name:'title',label:'Заголовок',min:5,ph:'Что продаёте?'},
        {name:'price',label:'Цена, ₸',type:'number',re:/^\d+$/,reMsg:'Только цифры'},
        {name:'cat',label:'Категория',type:'select',options:['Приводы','Защита','Экипировка','Аксессуары']},
        {name:'city',label:'Город',min:2},
        {name:'phone',label:'Телефон',re:/^[\d\s+()-]{10,}$/,reMsg:'Введите корректный номер'}
      ], onSubmit:v=>{
        S.listings.unshift({id:Date.now(),title:v.title,price:+v.price,cat:v.cat,city:v.city,seller:S.user.nick,phone:v.phone,own:true});
        save('listings'); toast('Объявление опубликовано',true); rerender();
      }});
      break;
    }
    case'del-listing':
      S.listings=S.listings.filter(l=>l.id!=id); save('listings'); toast('Объявление удалено'); rerender(); break;
    case'contact':{
      const l=S.listings.find(x=>x.id==id); if(!l) break;
      openModal(`<h3>Контакты продавца</h3><p class="sub">${esc(l.title)}</p>
        <div class="prow"><span><i class="fa-solid fa-user" style="color:var(--acc);width:26px"></i>${esc(l.seller)}</span><span class="pill">${esc(l.city)}</span></div>
        <div class="prow" style="border:0"><span><i class="fa-solid fa-phone" style="color:var(--acc);width:26px"></i>${esc(l.phone)}</span>
          <a class="btn btn-sm" href="tel:${esc(l.phone.replace(/[^\d+]/g,''))}">Позвонить</a></div>`,'contact');
      break;
    }
    case'media-open': lightbox(+id); break;
    case'lb-prev': lightbox(lbIndex-1); break;
    case'lb-next': lightbox(lbIndex+1); break;
    case'forum-open': topicOpen=+id; route(); window.scrollTo({top:0}); break;
    case'forum-back': topicOpen=null; route(); break;
    case'forum-new':{
      if(!S.user) return needLogin();
      formModal({title:'Новая тема',submit:'Создать тему',fields:[
        {name:'title',label:'Заголовок',min:5},
        {name:'tag',label:'Раздел',type:'select',options:['Снаряжение','Команды','Отчёты','Технический раздел','Общее']}
      ], onSubmit:v=>{
        const t={id:Date.now(),title:v.title,author:S.user.nick,tag:v.tag,replies:[]};
        S.forum.unshift(t); save('forum'); toast('Тема создана',true); topicOpen=t.id; route();
      }});
      break;
    }
    case'like':{
      const key=topicOpen+':'+id, on=!S.likes[key];
      if(on) S.likes[key]=1; else delete S.likes[key];
      save('likes');
      el.classList.toggle('on',on);
      el.innerHTML=`<i class="fa-${on?'solid':'regular'} fa-thumbs-up"></i><span>${(+el.dataset.base||0)+(on?1:0)}</span>`;
      break;
    }
    case'acc':{
      const acc=el.parentElement, ab=$('.ab',acc), open=!acc.classList.contains('open');
      $$('.acc.open').forEach(o=>{ if(o!==acc){ o.classList.remove('open'); $('.ab',o).style.maxHeight=0; $('button',o).setAttribute('aria-expanded','false'); }});
      acc.classList.toggle('open',open);
      ab.style.maxHeight=open?ab.scrollHeight+'px':0;
      el.setAttribute('aria-expanded',open);
      break;
    }
    case'soc': e.preventDefault(); toast('Скоро: ссылка на сообщество'); break;
  }
});

document.addEventListener('submit',e=>{
  if(e.target.id==='promoForm'){ e.preventDefault(); applyPromo($('#promoInp').value); }
  else if(e.target.id==='subForm'){
    e.preventDefault();
    const i=$('input',e.target);
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim())){ toast('Введите корректный email'); i.focus(); return; }
    i.value=''; toast('Вы подписаны на новости хаба',true);
  }
});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){ closeModal(); cartClose(); }
  if(e.key==='Enter'&&e.target.matches&&e.target.matches('[role="button"][data-act]')) e.target.click();
  if(lbIndex!==null&&$('#ov').classList.contains('show')){
    if(e.key==='ArrowLeft') lightbox(lbIndex-1);
    if(e.key==='ArrowRight') lightbox(lbIndex+1);
  }
});
window.addEventListener('scroll',()=>$('#toTop').classList.toggle('show',window.scrollY>500),{passive:true});

/* init */
applyTheme();
updateUser();
updateFavBadge();
renderCart();
route();
