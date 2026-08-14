const defaultProjects = [
  { id:'p-sever',code:'SE',color:'',name:'Переговорные · Север',client:'ООО «Север» · Москва',spaceType:'meeting',area:48,capacity:16,budget:4200000,stage:'Проработка решения',owner:'Вы',amount:'₽ 4,2 млн',progress:72,status:'В работе',statusClass:'work' },
  { id:'p-cinema',code:'TK',color:'orange',name:'Тихий кинотеатр',client:'Кинофестиваль · Казань',spaceType:'cinema',area:180,capacity:80,budget:2800000,stage:'Уточнение требований',owner:'Мария',amount:'₽ 2,8 млн',progress:45,status:'Ожидаем',statusClass:'wait' },
  { id:'p-university',code:'UN',color:'blue',name:'Учебный корпус',client:'Университет · Томск',spaceType:'education',area:80,capacity:40,budget:8700000,stage:'Проверка спецификации',owner:'Вы',amount:'₽ 8,7 млн',progress:86,status:'Проверка',statusClass:'review' },
  { id:'p-hq',code:'HQ',color:'purple',name:'Штаб-квартира · 12 этаж',client:'Fintech · Москва',spaceType:'conference',area:140,capacity:100,budget:6100000,stage:'Коммерческое предложение',owner:'Илья',amount:'₽ 6,1 млн',progress:92,status:'В работе',statusClass:'work' }
];
let projects=[];
try{projects=JSON.parse(localStorage.getItem('signal-projects-v1'))||defaultProjects}catch{projects=defaultProjects}
let currentProjectId=null;
function saveProjects(){localStorage.setItem('signal-projects-v1',JSON.stringify(projects))}

const bom = [
  { model:'MXA920W-S', title:'Потолочный микрофонный массив', qty:1, price:'₽ 624 000' },
  { model:'P300-IMX', title:'Аудиоконференц-процессор IntelliMix', qty:1, price:'₽ 358 000' },
  { model:'MXN5W-C', title:'Сетевой потолочный громкоговоритель', qty:4, price:'₽ 412 000' },
  { model:'SW-POE-240', title:'Управляемый PoE+ коммутатор', qty:1, price:'₽ 126 000' },
  { model:'USB-C-EXT', title:'Комплект USB 3.0 over CAT', qty:1, price:'₽ 68 000' },
  { model:'SERVICES', title:'Проектирование и пусконаладка', qty:1, price:'₽ 96 000' }
];
let activeBom = bom;

function renderProjects(items = projects) {
  const list = document.querySelector('#project-list');
  if (!list) return;
  list.innerHTML = items.map(p => `<div class="project-row" data-project-id="${p.id}">
    <span class="project-logo ${p.color}">${p.code}</span>
    <div class="project-main"><strong>${p.name}</strong><small>${p.client}</small></div>
    <div class="project-meta"><small>${p.stage}</small><strong>${p.owner}</strong></div>
    <strong>${p.amount}</strong>
    <span class="tag ${p.statusClass}">${p.status}</span>
    <button class="more">•••</button>
  </div>`).join('');
}

function renderKanban() {
  const cols = [
    ['КВАЛИФИКАЦИЯ', projects.slice(1,2)],
    ['РЕШЕНИЕ', [projects[0], projects[2]]],
    ['КОММЕРЧЕСКОЕ', projects.slice(3)]
  ];
  document.querySelector('#kanban').innerHTML = cols.map(([title, items]) => `<section class="kanban-col"><div class="kanban-head"><span>${title}</span><b>${items.length}</b></div>${items.map(p => `<article class="kanban-card" data-project-id="${p.id}"><small>${p.client}</small><h3>${p.name}</h3><footer><span>${p.amount}</span><span>${p.progress}% готово</span></footer></article>`).join('')}</section>`).join('');
}

function renderBom() {
  document.querySelector('#bom-table').innerHTML = activeBom.map(x => `<div class="bom-row"><div><strong>${x.model}</strong><small>${x.title}</small></div><span>${x.brand||'Shure'}</span><span>${x.qty} шт.</span><strong>${x.price}</strong></div>`).join('');
  document.querySelector('#bom-mini').innerHTML = activeBom.slice(0,8).map(x => `${x.group?`<div class="theatre-bom-group">${x.group}</div>`:''}<div class="bom-mini-row"><strong>${x.model}</strong><span>${x.qty} шт.</span><span>${x.price}</span></div>`).join('');
}

function money(value){return `₽ ${Math.round(value).toLocaleString('ru-RU')}`}
function buildTheatreBom(){
  const seats=Number(document.querySelector('#brief-capacity').value)||500;
  const wireless=Math.max(4,Number(document.querySelector('#wireless-channels').value)||16);
  const balcony=document.querySelector('#has-balcony').value==='yes';
  const orchestra=document.querySelector('#has-orchestra').value==='yes';
  const mainPerSide=seats>800?8:seats>400?6:4;
  const fills=Math.max(4,Math.ceil(seats/120))+(balcony?4:0);
  const subs=Math.max(2,Math.ceil(seats/250));
  const monitorQty=orchestra?8:6;
  const receiverQty=Math.ceil(wireless/4);
  activeBom=[
    {group:'FOH И СЦЕНА',model:'dLive C3500',title:'Цифровая FOH-консоль, 128 каналов',brand:'Allen & Heath',qty:1,price:money(2350000)},
    {model:'DM48',title:'Микшерное ядро / stage rack',brand:'Allen & Heath',qty:1,price:money(1680000)},
    {model:'DX168',title:'Сценический I/O 16×8',brand:'Allen & Heath',qty:orchestra?3:2,price:money((orchestra?3:2)*420000)},
    {group:'РАДИОСИСТЕМА',model:'ULXD4Q',title:'4-канальный цифровой приёмник Dante',brand:'Shure',qty:receiverQty,price:money(receiverQty*968000)},
    {model:'ULXD1/2',title:'Поясные и ручные передатчики',brand:'Shure',qty:wireless,price:money(wireless*145000)},
    {model:'UA845UWB',title:'Антенный распределитель',brand:'Shure',qty:Math.ceil(receiverQty/5),price:money(Math.ceil(receiverQty/5)*265000)},
    {group:'ОСНОВНАЯ АКУСТИКА',model:'A15 Focus/Wide',title:'Массив L/R для зрительного зала',brand:'L-Acoustics',qty:mainPerSide*2,price:money(mainPerSide*2*690000)},
    {model:'KS21',title:'Низкочастотная система',brand:'L-Acoustics',qty:subs,price:money(subs*760000)},
    {model:'X8',title:'Front-fill / balcony-fill',brand:'L-Acoustics',qty:fills,price:money(fills*245000)},
    {model:'LA4X',title:'Усилитель-контроллер',brand:'L-Acoustics',qty:Math.ceil((mainPerSide*2+subs+fills)/4),price:money(Math.ceil((mainPerSide*2+subs+fills)/4)*920000)},
    {group:'МОНИТОРИНГ И СЕТЬ',model:'X15 HiQ',title:'Сценический монитор',brand:'L-Acoustics',qty:monitorQty,price:money(monitorQty*395000)},
    {model:'AV-L3-POE',title:'Резервируемая Dante-сеть, 2 коммутатора',brand:'NETGEAR',qty:2,price:money(760000)},
    {model:'SERVICES-THEATRE',title:'Проектирование, измерения и ПНР',brand:'AV Multimedia',qty:1,price:money(Math.max(850000,seats*2200))}
  ];
  const total=activeBom.reduce((s,x)=>s+Number(String(x.price).replace(/\D/g,'')),0);
  document.querySelector('.solution-summary p').textContent=`${activeBom.length} позиций · ориентир ${money(total)} · 4 инженерных допущения`;
  renderBom();
}

function buildEducationBom(){
  const area=Math.max(20,Number(document.querySelector('#brief-area').value)||80);
  const seats=Math.max(10,Number(document.querySelector('#brief-capacity').value)||40);
  const micQty=Math.max(1,Math.ceil(area/45));
  const speakerQty=Math.max(4,Math.ceil(area/15));
  const cameraQty=area>60||seats>35?2:1;
  const displayQty=area>70?2:1;
  const audio=document.querySelector('#preferred-audio').value;
  const video=document.querySelector('#preferred-video').value;
  const camera=document.querySelector('#preferred-camera').value;
  const audioSets={
    shure:[
      {model:'MXA920W-S',title:`Потолочный микрофонный массив · расчёт ${micQty} зоны`,brand:'Shure',qty:micQty,price:money(micQty*624000)},
      {model:'P300-IMX',title:'DSP/AEC для ВКС и локального звукоусиления',brand:'Shure',qty:1,price:money(358000)},
      {model:'MXN5W-C',title:'Сетевой потолочный громкоговоритель',brand:'Shure',qty:speakerQty,price:money(speakerQty*103000)}],
    biamp:[
      {model:'Parlé TCM-X',title:`Потолочный микрофон Beamtracking · ${micQty} зоны`,brand:'Biamp',qty:micQty,price:money(micQty*510000)},
      {model:'TesiraFORTÉ X 800',title:'Конференц-процессор DSP/AEC',brand:'Biamp',qty:1,price:money(690000)},
      {model:'Desono C-IC6',title:'Потолочный громкоговоритель',brand:'Biamp',qty:speakerQty,price:money(speakerQty*78000)}],
    yamaha:[
      {model:'RM-CG',title:`Потолочный микрофонный массив · ${micQty} зоны`,brand:'Yamaha',qty:micQty,price:money(micQty*485000)},
      {model:'DME7',title:'Открытый DSP-процессор с AEC',brand:'Yamaha',qty:1,price:money(740000)},
      {model:'VXL1-16P',title:'Сетевой линейный громкоговоритель',brand:'Yamaha',qty:Math.max(2,Math.ceil(area/35)),price:money(Math.max(2,Math.ceil(area/35))*210000)}]
  };
  const videoSet=video==='crestron'
    ? {model:'DM-NVX-360',title:'4K60 AV-over-IP энкодер/декодер',brand:'Crestron',qty:displayQty+2,price:money((displayQty+2)*395000)}
    : {model:'SW-0402-MV-HDBT-H2A',title:'Матричный коммутатор 4×2 HDMI/HDBaseT',brand:'WyreStorm',qty:1,price:money(465000)};
  const cameraItems=camera==='crestron'
    ? {model:'IV-CAM-I12-W-1B',title:'Автотрекинговая камера 1 Beyond i12',brand:'Crestron',qty:cameraQty,price:money(cameraQty*720000)}
    : {model:'VC-TR60A',title:'Автотрекинговая PTZ-камера преподавателя',brand:'Lumens',qty:1,price:money(485000)};
  activeBom=[
    ...audioSets[audio].map((x,i)=>i===0?{group:`АУДИО · ${x.brand.toUpperCase()}`,...x}:x),
    {group:`ВИДЕО · ${cameraItems.brand.toUpperCase()} + ${videoSet.brand.toUpperCase()}`,...cameraItems},
    ...(camera==='lumens'&&cameraQty>1?[{model:'VC-A61P',title:'PTZ-камера обзора аудитории 4K',brand:'Lumens',qty:1,price:money(395000)}]:[]),
    videoSet,
    ...(video==='wyrestorm'?[{model:'TX-70-4K',title:'HDBaseT-передатчик для кафедры и гостевого источника',brand:'WyreStorm',qty:2,price:money(230000)},{model:'RX-70-4K',title:'HDBaseT-приёмник дисплея',brand:'WyreStorm',qty:displayQty,price:money(displayQty*118000)}]:[]),
    {model:'DISPLAY-86-4K',title:'Профессиональная панель 86″ 4K',brand:'Professional Display',qty:displayQty,price:money(displayQty*430000)},
    {group:'СЕТЬ И ИНТЕГРАЦИЯ',model:'AV-L3-POE-240',title:'Управляемый PoE+ коммутатор Dante/NDI',brand:'NETGEAR',qty:1,price:money(185000)},
    {model:'SERVICES-EDU',title:'Проектирование, программирование и ПНР',brand:'AV Multimedia',qty:1,price:money(Math.max(280000,area*4200))}
  ];
  const total=activeBom.reduce((s,x)=>s+Number(String(x.price).replace(/\D/g,'')),0);
  document.querySelector('.solution-summary p').textContent=`${activeBom.length} позиций · ${micQty} микрофонные зоны · ${audioSets[audio][0].brand} + ${videoSet.brand} · ${money(total)}`;
  diagramTemplates.education.nodes[1][0]=`${cameraItems.brand} ×${cameraQty}`;
  diagramTemplates.education.nodes[2][0]=videoSet.brand;
  diagramTemplates.education.nodes[5][0]=audioSets[audio][1].model;
  diagramTemplates.education.nodes[6][0]=`${audioSets[audio][0].model} ×${micQty}`;
  renderBom();
}

const venueNames={meeting:'Переговорная',education:'Учебная аудитория',conference:'Конференц-зал',theatre:'Театр',assembly:'Актовый зал',cinema:'Кинозал',museum:'Музей / выставка',restaurant:'Ресторан / банкетный зал',sports:'Спортивный зал',studio:'Студия записи / трансляции',control:'Ситуационный центр',hotel:'Гостиничный конференц-комплекс'};
function buildGenericBom(type){
  const area=Math.max(20,Number(document.querySelector('#brief-area').value)||60),seats=Math.max(8,Number(document.querySelector('#brief-capacity').value)||20);
  const audio=document.querySelector('#preferred-audio').value,video=document.querySelector('#preferred-video').value,camera=document.querySelector('#preferred-camera').value;
  const micQty=Math.max(1,Math.ceil(area/(type==='conference'||type==='assembly'?55:45)));
  const speakerQty=Math.max(4,Math.ceil(area/(type==='sports'?35:type==='museum'||type==='restaurant'?22:18)));
  const cameraQty=['studio','control'].includes(type)?3:area>70||seats>40?2:1;
  const audioModels={shure:['MXA920W-S','P300-IMX','MXN5W-C','Shure'],biamp:['Parlé TCM-X','TesiraFORTÉ X 800','Desono C-IC6','Biamp'],yamaha:['RM-CG','DME7','VXL1-16P','Yamaha']}[audio];
  const videoItem=video==='crestron'?{model:'DM-NVX-360',brand:'Crestron',title:'4K60 AV-over-IP энкодер/декодер',qty:Math.max(3,Math.ceil(area/60)+2),unit:395000}:{model:'SW-0402-MV-HDBT-H2A',brand:'WyreStorm',title:'Матричный коммутатор HDMI/HDBaseT',qty:1,unit:465000};
  const cameraItem=camera==='crestron'?{model:'IV-CAM-I12-W-1B',brand:'Crestron',title:'Автотрекинговая камера 1 Beyond',unit:720000}:{model:'VC-TR60A',brand:'Lumens',title:'Автотрекинговая PTZ-камера',unit:485000};
  activeBom=[
    {group:`${venueNames[type].toUpperCase()} · АУДИО`,model:audioModels[0],title:`Микрофонная зона · расчёт по площади ${area} м²`,brand:audioModels[3],qty:micQty,price:money(micQty*(audio==='shure'?624000:audio==='biamp'?510000:485000))},
    {model:audioModels[1],title:'DSP/AEC и маршрутизация аудио',brand:audioModels[3],qty:1,price:money(audio==='shure'?358000:audio==='biamp'?690000:740000)},
    {model:audioModels[2],title:type==='sports'?'Система распределённого звукоусиления':'Громкоговорители помещения',brand:audioModels[3],qty:speakerQty,price:money(speakerQty*(audio==='shure'?103000:audio==='biamp'?78000:210000))},
    {group:'ВИДЕО И КАМЕРЫ',model:videoItem.model,title:videoItem.title,brand:videoItem.brand,qty:videoItem.qty,price:money(videoItem.qty*videoItem.unit)},
    {model:cameraItem.model,title:cameraItem.title,brand:cameraItem.brand,qty:cameraQty,price:money(cameraQty*cameraItem.unit)},
    {model:'DISPLAY-86-4K',title:type==='control'?'Панели видеостены 4K':'Профессиональная панель 86″ 4K',brand:'Professional Display',qty:Math.max(1,Math.ceil(area/90)),price:money(Math.max(1,Math.ceil(area/90))*430000)},
    {group:'ИНФРАСТРУКТУРА',model:'AV-L3-POE-240',title:'Управляемый PoE+ коммутатор AV-сети',brand:'NETGEAR',qty:1,price:money(185000)},
    {model:'SERVICES-AV',title:'Проектирование, программирование и ПНР',brand:'AV Multimedia',qty:1,price:money(Math.max(240000,area*3800))}
  ];
  const total=activeBom.reduce((s,x)=>s+Number(String(x.price).replace(/\D/g,'')),0);
  document.querySelector('.solution-summary p').textContent=`${activeBom.length} позиций · ${venueNames[type]} · ${audioModels[3]} + ${videoItem.brand} · ${money(total)}`;
  diagramTemplates.conference.nodes[0][0]=venueNames[type];diagramTemplates.conference.nodes[2][0]=audioModels[1];diagramTemplates.conference.nodes[4][0]=`${audioModels[0]} ×${micQty}`;diagramTemplates.conference.nodes[5][0]=`${audioModels[2]} ×${speakerQty}`;
  renderBom();
}

const titles = {dashboard:'Обзор',projects:'Проекты',brief:'Новый бриф',check:'Проверка BOM',solutions:'Решения',diagram:'Схема соединений',catalog:'Каталог',advisor:'AI-советник'};
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelector(`#${name}-view`)?.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.view === name));
  document.querySelector('#page-title').textContent = titles[name] || 'Обзор';
  window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click', e => {
  const target = e.target.closest('[data-view]');
  if (target) showView(target.dataset.view);
});
function startNewProject(){currentProjectId=null;step=1;document.querySelector('#brief-name').value='Новый AV-проект';document.querySelector('#brief-client').value='Новый заказчик';document.querySelector('#space-type').value='meeting';document.querySelector('#brief-area').value=48;document.querySelector('#brief-capacity').value=16;document.querySelector('#brief-budget').value=3000000;document.querySelector('#space-type').dispatchEvent(new Event('change'));updateStep();showView('brief')}
['new-project','new-project-2','quick-brief'].forEach(id => document.querySelector(`#${id}`)?.addEventListener('click',startNewProject));
document.querySelector('#quick-bom')?.addEventListener('click', () => showView('check'));

let step = 1;
function updateStep() {
  document.querySelectorAll('.form-step').forEach(s => s.classList.toggle('active', Number(s.dataset.step) === step));
  document.querySelector('#step-current').textContent = step;
  document.querySelector('#prev-step').disabled = step === 1;
  document.querySelector('#next-step').textContent = step === 3 ? 'Сохранить и проверить →' : 'Продолжить →';
  const hints = ['Укажите площадь и вместимость — это поможет оценить покрытие микрофонов и акустики.','Выберите основные сценарии. Мы проверим, нужен ли AEC, DSP, Dante и внешнее управление.','Проверьте состав решения. Цены предварительные, а замечания нужно закрыть перед выпуском КП.'];
  document.querySelector('#helper-text').textContent = hints[step-1];
  document.querySelectorAll('#brief-view .workflow-strip span').forEach((node,i)=>{node.classList.toggle('done',i<step-1);node.classList.toggle('current',i===step-1)});
}
function buildCurrentSolution(){const type=document.querySelector('#space-type').value;if(type==='theatre'){buildTheatreBom();document.querySelector('#diagram-template').value='theatre';renderDiagram('theatre')}else if(type==='education'){buildEducationBom();document.querySelector('#diagram-template').value='education';renderDiagram('education')}else{buildGenericBom(type);document.querySelector('#diagram-template').value='conference';renderDiagram('conference')}}
function persistBriefProject(){const name=document.querySelector('#brief-name').value||'Новый AV-проект',budget=Number(document.querySelector('#brief-budget').value)||0;let project=projects.find(x=>x.id===currentProjectId);if(!project){project={id:`p-${Date.now()}`,code:name.slice(0,2).toUpperCase(),color:'',owner:'Вы',statusClass:'review'};projects.unshift(project);currentProjectId=project.id}Object.assign(project,{name,client:document.querySelector('#brief-client').value||'Новый заказчик',spaceType:document.querySelector('#space-type').value,area:Number(document.querySelector('#brief-area').value)||0,capacity:Number(document.querySelector('#brief-capacity').value)||0,budget,stage:'Инженерная проверка',amount:money(budget),progress:75,status:'Проверка',bom:activeBom,audio:document.querySelector('#preferred-audio').value,video:document.querySelector('#preferred-video').value,camera:document.querySelector('#preferred-camera').value});saveProjects();renderProjects();renderKanban();return project}
function runProjectChecks(){const models=activeBom.map(x=>x.model).join(' '),hasDsp=/P300|Tesira|DME|dLive/.test(models),hasNetwork=/POE|PoE|NETGEAR|AV-L3/.test(models),hasVideo=/WyreStorm|DM-NVX|SW-0402|DISPLAY/.test(activeBom.map(x=>`${x.model} ${x.brand}`).join(' '));const checks=[['ok','✓','Аудиотракт и DSP',hasDsp?'DSP/AEC присутствует и включён в спецификацию.':'Требуется добавить DSP/AEC.'],[hasNetwork?'ok':'bad',hasNetwork?'✓':'!','Сетевая инфраструктура',hasNetwork?'AV-коммутатор и PoE-питание предусмотрены.':'Не найден AV/PoE-коммутатор.'],[hasVideo?'ok':'warn-result',hasVideo?'✓':'?','Видеотракт',hasVideo?'Коммутация, камеры и устройства отображения включены.':'Уточните требования к видео и камерам.']];const good=checks.filter(x=>x[0]==='ok').length,score=70+good*10;document.querySelector('#check-score').textContent=score;document.querySelector('#check-label').textContent=score>=90?'Готово к выпуску':'Нужно уточнение';document.querySelector('#check-summary').textContent=score>=90?'Основные подсистемы проверены':'Есть незакрытые вопросы';document.querySelector('#dynamic-checks').innerHTML=checks.map(x=>`<div class="check-result ${x[0]}"><span>${x[1]}</span><div><strong>${x[2]}</strong><p>${x[3]}</p></div></div>`).join('');document.querySelector('#bom-table').innerHTML=activeBom.map(x=>`<div class="bom-row"><div><strong>${x.model}</strong><small>${x.title}</small></div><span>${x.brand||''}</span><span>${x.qty} шт.</span><strong>${x.price}</strong></div>`).join('');toast(`Проверка завершена · ${score}/100`)}
document.querySelector('#next-step').addEventListener('click', () => {if(step<3){step++;if(step===3)buildCurrentSolution();updateStep()}else{persistBriefProject();runProjectChecks();showView('check')}});
document.querySelector('#prev-step').addEventListener('click', () => { if(step > 1){ step--; updateStep(); } });
document.querySelectorAll('.option').forEach(option => option.addEventListener('click', () => setTimeout(() => option.classList.toggle('active', option.querySelector('input').checked), 0)));
document.querySelector('#search').addEventListener('input', e => { const q=e.target.value.toLowerCase(); renderProjects(projects.filter(p => `${p.name} ${p.client}`.toLowerCase().includes(q))); });
document.querySelector('#run-check').addEventListener('click',runProjectChecks);
document.querySelector('#check-to-diagram').addEventListener('click',()=>{const project=projects.find(x=>x.id===currentProjectId);if(project){project.progress=90;project.stage='Схема соединений';saveProjects();renderProjects();renderKanban()}showView('diagram')});
document.querySelector('#space-type').addEventListener('change',e=>{
  const theatre=e.target.value==='theatre';
  document.querySelector('#theatre-fields').classList.toggle('visible',theatre);
  document.querySelector('#brief-view').classList.toggle('theatre-mode',theatre);
  if(theatre){document.querySelector('#brief-name').value='Драматический театр · большой зал';document.querySelector('#brief-area').value=850;document.querySelector('#brief-capacity').value=620;document.querySelector('#brief-budget').value=35000000;document.querySelector('#helper-text').textContent='Для театра критичны геометрия зала, балкон, оркестровая яма, число радиоканалов и требуемый SPL. После брифа будет построен отдельный FOH/Stage тракт.'}
  if(e.target.value==='education'){document.querySelector('#brief-name').value='Учебная аудитория';document.querySelector('#brief-area').value=80;document.querySelector('#brief-capacity').value=40;document.querySelector('#brief-budget').value=6500000;document.querySelector('#helper-text').textContent='Количество MXA920 рассчитывается по площади: ориентировочно одна зона на 40–45 м². Видеотракт включает камеры Lumens и матричную коммутацию WyreStorm.'}
  const presets={meeting:['Переговорная комната',48,16,3000000],conference:['Конференц-зал',180,120,12000000],assembly:['Актовый зал',350,300,18000000],cinema:['Кинозал',240,120,16000000],museum:['Выставочное пространство',500,150,14000000],restaurant:['Банкетный зал',260,180,9000000],sports:['Спортивный зал',900,600,22000000],studio:['Студия трансляции',120,20,15000000],control:['Ситуационный центр',160,45,18000000],hotel:['Гостиничный конференц-комплекс',420,350,26000000]};
  if(!currentProjectId&&presets[e.target.value]){const p=presets[e.target.value];document.querySelector('#brief-name').value=p[0];document.querySelector('#brief-area').value=p[1];document.querySelector('#brief-capacity').value=p[2];document.querySelector('#brief-budget').value=p[3]}
});
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
document.addEventListener('keydown', e => { if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector('#search').focus()} });
document.addEventListener('click',e=>{const cancel=e.target.closest('.dialog-close, button[value="cancel"]');if(cancel){const dialog=cancel.closest('dialog');if(dialog?.open){e.preventDefault();dialog.close()}}});

const lineTypes = {
  dante:{label:'Dante / AES67',color:'#8667e8',cable:'CAT6A, экранированный'},
  usb:{label:'USB 3.0',color:'#4c71ff',cable:'USB-C / USB over CAT'},
  analog:{label:'Analog audio',color:'#e9a23b',cable:'2× balanced audio'},
  network:{label:'LAN / PoE+',color:'#14a577',cable:'CAT6A, PoE+'},
  hdmi:{label:'HDMI',color:'#d96658',cable:'HDMI 2.0 / AOC'}
};

const diagramTemplates = {
  conference:{nodes:[['Laptop','Ноутбук',70,165],['USB-C-EXT','USB extender',245,165],['P300-IMX','DSP / AEC',430,165],['SW-POE-240','PoE+ switch',620,165],['MXA920W-S','Микрофон',800,80],['MXN5W-C ×4','Громкоговорители',800,250]],links:[[0,1,'usb'],[1,2,'usb'],[2,3,'dante'],[3,4,'network'],[3,5,'network']]},
  education:{nodes:[['Lectern / BYOD','Источники',30,60],['Lumens PTZ ×2','Камеры',30,260],['WyreStorm 4×2','Видео matrix',250,60],['PC / USB','ВКС',250,260],['PoE+ / Dante','AV switch',470,160],['P300-IMX','DSP / AEC',665,250],['MXA920 ×2','Микрофоны',850,210],['Displays ×2','86″ 4K',665,50],['MXN5W-C ×6','Акустика',850,305]],links:[[0,2,'hdmi'],[1,4,'network'],[2,4,'network'],[2,7,'hdmi'],[3,4,'usb'],[4,5,'dante'],[4,6,'network'],[5,8,'dante']]},
  theatre:{nodes:[['ULXD4Q','Радиосистема',30,55],['DX168 ×3','Stage I/O',30,245],['dLive C3500','FOH console',225,150],['Dante Core','Primary / Secondary',430,150],['LA4X rack','Усиление',635,55],['A15 L/R','Основной массив',825,40],['X8 fills','Зоны / балкон',825,145],['X15 HiQ','Мониторы сцены',825,260]],links:[[0,2,'dante'],[1,2,'dante'],[2,3,'dante'],[3,4,'dante'],[4,5,'analog'],[4,6,'analog'],[3,7,'dante']]},
  sound:{nodes:[['MXW2X','Радиомикрофон',70,90],['MXWAPXD2','Приёмник / DSP',280,150],['SW-POE-240','Dante switch',520,150],['MXN5W-C ×4','Громкоговорители',760,150],['Laptop','Источник',70,260]],links:[[0,1,'analog'],[4,1,'usb'],[1,2,'dante'],[2,3,'network']]},
  wireless:{nodes:[['ULXD2 ×4','Передатчики',70,150],['ULXD4Q','Приёмник',290,150],['ANI4OUT-XLR','Dante interface',520,150],['Mixer / DSP','Внешний DSP',750,150]],links:[[0,1,'analog'],[1,2,'dante'],[2,3,'analog']]}
};

function renderDiagram(type='conference'){
  const data=diagramTemplates[type];
  const width=980,height=390;
  const links=data.links.map(([a,b,t],i)=>{const A=data.nodes[a],B=data.nodes[b],y1=A[3]+38,y2=B[3]+38,x1=A[2]+130,x2=B[2];return `<path d="M ${x1} ${y1} C ${(x1+x2)/2} ${y1}, ${(x1+x2)/2} ${y2}, ${x2} ${y2}" fill="none" stroke="${lineTypes[t].color}" stroke-width="3"/><circle cx="${x1}" cy="${y1}" r="4" fill="${lineTypes[t].color}"/><circle cx="${x2}" cy="${y2}" r="4" fill="${lineTypes[t].color}"/>`}).join('');
  const nodes=data.nodes.map((n,i)=>`<g class="diagram-node"><rect x="${n[2]}" y="${n[3]}" width="130" height="76" rx="9" fill="white" stroke="#dfe6e2"/><rect x="${n[2]}" y="${n[3]}" width="5" height="76" rx="3" fill="${['#14a577','#4c71ff','#8667e8','#e9a23b'][i%4]}"/><text x="${n[2]+16}" y="${n[3]+31}" font-size="12" font-weight="700" fill="#15201f">${n[0]}</text><text x="${n[2]+16}" y="${n[3]+49}" font-size="9" fill="#72807d">${n[1]}</text></g>`).join('');
  const svg=`<svg id="connection-svg" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${links}${nodes}</svg>`;
  document.querySelector('#diagram-canvas').innerHTML=svg;
  const used=[...new Set(data.links.map(l=>l[2]))];
  document.querySelector('#diagram-legend').innerHTML=used.map(t=>`<span class="legend-item"><i class="legend-line" style="background:${lineTypes[t].color}"></i>${lineTypes[t].label}</span>`).join('');
  document.querySelector('#connection-count').textContent=`${data.links.length} линий`;
  document.querySelector('#connection-list').innerHTML=data.links.map(([a,b,t],i)=>`<div class="connection-row"><strong>AV-${String(i+1).padStart(2,'0')}</strong><span>${data.nodes[a][0]}</span><span>→</span><span>${data.nodes[b][0]}</span><span class="line-chip"><i style="background:${lineTypes[t].color}"></i>${lineTypes[t].label}</span><span>${lineTypes[t].cable}</span></div>`).join('');
  document.querySelector('#diagram-subtitle').textContent=type==='theatre'?'Театр · FOH, сцена, радиосистема, усиление и акустика.':type==='education'?'Учебная аудитория · аудио, камеры Lumens и коммутация WyreStorm.':'Построено из текущей спецификации.';
}

document.querySelector('#diagram-template')?.addEventListener('change',e=>renderDiagram(e.target.value));
document.querySelector('#download-diagram')?.addEventListener('click',()=>{const svg=document.querySelector('#connection-svg')?.outerHTML;if(!svg)return;const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const a=document.createElement('a');a.href=url;a.download='AV-connection-diagram.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Схема подготовлена в SVG')});
document.querySelector('#finish-project')?.addEventListener('click',()=>{const p=projects.find(x=>x.id===currentProjectId);if(p){p.progress=100;p.stage='Готов к коммерческому предложению';p.status='В работе';p.statusClass='work';saveProjects();renderProjects();renderKanban()}toast('Полный цикл проектирования завершён');showView('projects')});

const fallbackEquipment = [
  {model:'MXA920W-S',title:'Потолочный микрофонный массив',brand:'Shure',category:'Микрофоны',interfaces:['Dante','AES67','PoE+'],price:624000},
  {model:'P300-IMX',title:'Аудиоконференц-процессор IntelliMix',brand:'Shure',category:'DSP',interfaces:['Dante','USB','Analog'],price:358000},
  {model:'MXN5W-C',title:'Сетевой потолочный громкоговоритель',brand:'Shure',category:'Акустика',interfaces:['Dante','AES67','PoE+'],price:103000},
  {model:'MXWAPXD2=-Z11',title:'Точка доступа MXW neXt 2',brand:'Shure',category:'Радиосистемы',interfaces:['Dante','USB-C','PoE+'],price:486000},
  {model:'ULXD4Q',title:'Четырёхканальный цифровой приёмник',brand:'Shure',category:'Радиосистемы',interfaces:['Dante','RF','XLR'],price:968000},
  {model:'SW-POE-240',title:'Управляемый AV PoE+ коммутатор',brand:'NETGEAR',category:'Сеть',interfaces:['1GbE','PoE+','SFP'],price:126000}
];
let equipment=[];
function saveEquipment(){localStorage.setItem('signal-equipment-v2',JSON.stringify(equipment))}
function renderEquipment(){
  const q=(document.querySelector('#catalog-search')?.value||'').toLowerCase(),cat=document.querySelector('#catalog-category')?.value||'';
  const items=equipment.filter(x=>(!cat||x.category===cat)&&`${x.model} ${x.title} ${x.brand} ${x.category}`.toLowerCase().includes(q));
  document.querySelector('#equipment-count').textContent=equipment.length;
  document.querySelector('#equipment-list').innerHTML=items.length?items.map(x=>`<div class="equipment-row"><div><strong>${x.model}</strong><small>${x.title}</small></div><span>${x.brand}</span><span>${x.category}</span><span class="interface-tags">${(x.interfaces||[]).map(i=>`<i>${i}</i>`).join('')}</span><strong>${Number(x.price||0).toLocaleString('ru-RU')} ₽</strong></div>`).join(''):'<div class="catalog-empty">Ничего не найдено</div>';
}
function refreshCategories(){const current=document.querySelector('#catalog-category').value;const categories=[...new Set(equipment.map(x=>x.category).filter(Boolean))].sort();document.querySelector('#catalog-category').innerHTML='<option value="">Все категории</option>'+categories.map(x=>`<option>${x}</option>`).join('');document.querySelector('#catalog-category').value=categories.includes(current)?current:''}
async function initEquipment(){
  const local=localStorage.getItem('signal-equipment-v2');
  if(local){try{equipment=JSON.parse(local)}catch{equipment=[]}}
  try{const r=await fetch('equipment.json');const base=await r.json();if(!equipment.length)equipment=base;else base.forEach(item=>{if(!equipment.some(x=>x.model.toLowerCase()===item.model.toLowerCase()&&x.brand.toLowerCase()===item.brand.toLowerCase()))equipment.push(item)})}catch{if(!equipment.length)equipment=fallbackEquipment}saveEquipment();
  refreshCategories();renderEquipment();
}
document.querySelector('#catalog-search')?.addEventListener('input',renderEquipment);document.querySelector('#catalog-category')?.addEventListener('change',renderEquipment);
document.querySelector('#add-equipment')?.addEventListener('click',()=>document.querySelector('#equipment-dialog').showModal());
document.querySelector('#equipment-form')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);equipment.unshift({model:f.get('model'),title:f.get('title'),brand:f.get('brand'),category:f.get('category'),interfaces:String(f.get('interfaces')||'').split(',').map(x=>x.trim()).filter(Boolean),price:Number(f.get('price')),updatedAt:new Date().toISOString()});saveEquipment();refreshCategories();renderEquipment();e.target.reset();document.querySelector('#equipment-dialog').close();toast('Оборудование сохранено офлайн')});
document.querySelector('#catalog-export')?.addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(equipment,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='signal-equipment.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
function valueByKeys(row,keys){const entries=Object.entries(row);for(const key of keys){const found=entries.find(([k])=>k.toLowerCase().trim().includes(key));if(found&&found[1]!==undefined&&found[1]!==null)return found[1]}return ''}
function normalizeImportRow(row){const model=String(valueByKeys(row,['model','модель','артикул','sku','код товара','part number'])).trim();if(!model)return null;const rawInterfaces=valueByKeys(row,['interface','интерфейс','подключение']);return {model,title:String(valueByKeys(row,['description','описание','наименование','name','товар']))||model,brand:String(valueByKeys(row,['brand','бренд','производитель','vendor']))||'Не указан',category:String(valueByKeys(row,['category','категория','группа']))||'Без категории',interfaces:Array.isArray(rawInterfaces)?rawInterfaces:String(rawInterfaces).split(/[,;/]/).map(x=>x.trim()).filter(Boolean),price:Number(String(valueByKeys(row,['price','цена','ррц','msrp','стоимость'])).replace(/[^\d.,]/g,'').replace(',','.'))||0,updatedAt:new Date().toISOString()}}
function parseCSV(text){const lines=text.replace(/^\uFEFF/,'').split(/\r?\n/).filter(x=>x.trim());if(!lines.length)return[];const delimiter=(lines[0].match(/;/g)||[]).length>(lines[0].match(/,/g)||[]).length?';':',';const parseLine=line=>{const out=[];let value='',quoted=false;for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'&&line[i+1]==='"'){value+='"';i++}else if(ch==='"'){quoted=!quoted}else if(ch===delimiter&&!quoted){out.push(value.trim());value=''}else value+=ch}out.push(value.trim());return out};const headers=parseLine(lines[0]);return lines.slice(1).map(line=>Object.fromEntries(parseLine(line).map((v,i)=>[headers[i]||`column_${i}`,v])))}
function mergeEquipment(items){let added=0,updated=0;items.filter(Boolean).forEach(item=>{const index=equipment.findIndex(x=>x.model.toLowerCase()===item.model.toLowerCase()&&x.brand.toLowerCase()===item.brand.toLowerCase());if(index>=0){equipment[index]={...equipment[index],...item};updated++}else{equipment.unshift(item);added++}});saveEquipment();refreshCategories();renderEquipment();return {added,updated}}
document.querySelector('#catalog-import')?.addEventListener('change',async e=>{try{const file=e.target.files[0];if(!file)return;let rows=[];const name=file.name.toLowerCase();if(name.endsWith('.json')){const data=JSON.parse(await file.text());if(!Array.isArray(data))throw Error('JSON должен быть массивом');rows=data.map(normalizeImportRow)}else if(name.endsWith('.csv')){rows=parseCSV(await file.text()).map(normalizeImportRow)}else{if(typeof XLSX==='undefined')throw Error('XLSX parser unavailable');const workbook=XLSX.read(await file.arrayBuffer(),{type:'array'});rows=XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]],{defval:''}).map(normalizeImportRow)}const result=mergeEquipment(rows);toast(`Прайс загружен: +${result.added}, обновлено ${result.updated}`);e.target.value=''}catch(error){console.error(error);toast('Не удалось прочитать прайс-лист')}});

const brandPacks={
  'Martin Audio':[
    {model:'TORUS T1215',title:'Пассивная система постоянной кривизны 15°',brand:'Martin Audio',category:'Акустика',interfaces:['NL4'],price:0},
    {model:'FlexPoint FP12',title:'Коаксиальная широкополосная система 12″',brand:'Martin Audio',category:'Акустика',interfaces:['NL4'],price:0},
    {model:'iKON iK42',title:'Четырёхканальный усилитель с DSP и Dante',brand:'Martin Audio',category:'Усиление',interfaces:['Dante','AES3','Analog'],price:0},
    {model:'SXCF118',title:'Кардиоидный сабвуфер 18″',brand:'Martin Audio',category:'Акустика',interfaces:['NL4'],price:0}],
  'Biamp':[
    {model:'TesiraFORTÉ X 400',title:'Конференц-процессор с 4 каналами AEC',brand:'Biamp',category:'DSP',interfaces:['Dante','AVB','USB'],price:0},
    {model:'TesiraFORTÉ X 800',title:'Конференц-процессор с 8 каналами AEC',brand:'Biamp',category:'DSP',interfaces:['Dante','AVB','USB'],price:0},
    {model:'Parlé TCM-X',title:'Потолочный микрофон Beamtracking',brand:'Biamp',category:'Микрофоны',interfaces:['PoE+','AVB'],price:0},
    {model:'Desono C-IC6',title:'Потолочный громкоговоритель 6.5″',brand:'Biamp',category:'Акустика',interfaces:['Low-Z'],price:0}],
  'Shure':[
    {model:'MXA920W-S',title:'Потолочный микрофонный массив',brand:'Shure',category:'Микрофоны',interfaces:['Dante','AES67','PoE+'],price:0},
    {model:'MXA902W-S',title:'Микрофонный массив с громкоговорителем',brand:'Shure',category:'Микрофоны',interfaces:['Dante','AES67','PoE+'],price:0},
    {model:'MXWAPXD2=-Z11',title:'Двухканальная точка доступа MXW neXt 2',brand:'Shure',category:'Радиосистемы',interfaces:['Dante','USB-C','PoE+'],price:0},
    {model:'ULXD4Q',title:'Четырёхканальный цифровой приёмник',brand:'Shure',category:'Радиосистемы',interfaces:['Dante','RF','XLR'],price:0}],
  'Allen & Heath':[
    {model:'dLive C3500',title:'Цифровая FOH-консоль, 128 каналов',brand:'Allen & Heath',category:'Микшерные системы',interfaces:['gigaACE','Dante'],price:0},
    {model:'Avantis Solo',title:'Цифровая микшерная консоль 64 канала',brand:'Allen & Heath',category:'Микшерные системы',interfaces:['SLink','Dante'],price:0},
    {model:'CQ-20B',title:'Компактный цифровой микшер 20 входов',brand:'Allen & Heath',category:'Микшерные системы',interfaces:['USB','SD','Wi-Fi'],price:0},
    {model:'DX168',title:'Сценический I/O 16×8',brand:'Allen & Heath',category:'Сценическая инфраструктура',interfaces:['DX','XLR'],price:0}],
  'WyreStorm':[
    {model:'NHD-500-TX',title:'4K60 AV-over-IP энкодер',brand:'WyreStorm',category:'AV over IP',interfaces:['HDMI','1GbE','PoE'],price:0},
    {model:'NHD-500-RX',title:'4K60 AV-over-IP декодер',brand:'WyreStorm',category:'AV over IP',interfaces:['HDMI','1GbE','PoE'],price:0},
    {model:'MX-1007-HYB',title:'Гибридное матричное шасси 10×7',brand:'WyreStorm',category:'Видеокоммутация',interfaces:['HDMI','HDBT'],price:0},
    {model:'SW-0402-MV-HDBT-H2A',title:'Матричный коммутатор 4×2 HDMI/HDBaseT',brand:'WyreStorm',category:'Видеокоммутация',interfaces:['HDMI','HDBT','LAN'],price:0}],
  'Lumens':[
    {model:'VC-TR60A',title:'Автотрекинговая PTZ-камера преподавателя',brand:'Lumens',category:'Камеры',interfaces:['HDMI','3G-SDI','USB','IP'],price:0},
    {model:'VC-A61P',title:'PTZ-камера 4K для обзора аудитории',brand:'Lumens',category:'Камеры',interfaces:['HDMI','3G-SDI','IP','PoE+'],price:0},
    {model:'LC200',title:'Система записи и потоковой трансляции',brand:'Lumens',category:'Запись и трансляция',interfaces:['HDMI','3G-SDI','IP'],price:0}],
  'Crestron':[
    {model:'DM-NVX-360',title:'AV-over-IP энкодер/декодер 4K60',brand:'Crestron',category:'AV over IP',interfaces:['HDMI','1GbE','PoE+'],price:0},
    {model:'UC-CX100-T',title:'Комплект для Microsoft Teams Rooms',brand:'Crestron',category:'ВКС',interfaces:['USB','HDMI','LAN'],price:0},
    {model:'TST-1080',title:'Беспроводная сенсорная панель 10.1″',brand:'Crestron',category:'Управление',interfaces:['Wi-Fi','LAN'],price:0},
    {model:'IV-CAM-I12-W-1B',title:'Автотрекинговая камера 1 Beyond i12',brand:'Crestron',category:'Камеры',interfaces:['HDMI','3G-SDI','IP'],price:0}],
  'EM Acoustics':[
    {model:'R10',title:'Точечная система с контролируемой направленностью',brand:'EM Acoustics',category:'Акустика',interfaces:['NL4'],price:0},
    {model:'HALO-B',title:'Компактный линейный массив',brand:'EM Acoustics',category:'Акустика',interfaces:['NL4'],price:0},
    {model:'QUAD-12',title:'Кардиоидный сабвуфер двойной 12″',brand:'EM Acoustics',category:'Акустика',interfaces:['NL4'],price:0}],
  'Yamaha':[
    {model:'DM7',title:'Цифровая микшерная консоль',brand:'Yamaha',category:'Микшерные системы',interfaces:['Dante','AES3','USB'],price:0},
    {model:'DM3-D',title:'Компактная цифровая консоль с Dante',brand:'Yamaha',category:'Микшерные системы',interfaces:['Dante','USB','Analog'],price:0},
    {model:'DME7',title:'Открытый DSP-процессор',brand:'Yamaha',category:'DSP',interfaces:['Dante','AES67','USB'],price:0},
    {model:'VXL1-16P',title:'Сетевой линейный громкоговоритель',brand:'Yamaha',category:'Акустика',interfaces:['Dante','PoE+'],price:0},
    {model:'RM-CG',title:'Потолочный микрофонный массив',brand:'Yamaha',category:'Микрофоны',interfaces:['Dante','PoE+'],price:0}]
};
let pendingUpdates=[];
function renderBrandSelector(){document.querySelector('#brand-selector').innerHTML=Object.keys(brandPacks).map(name=>`<button type="button" class="brand-chip active" data-brand="${name}">${name}</button>`).join('')}
document.querySelector('#update-catalog')?.addEventListener('click',()=>{renderBrandSelector();pendingUpdates=[];document.querySelector('#apply-updates').disabled=true;document.querySelector('#update-dialog').showModal()});
document.querySelector('#brand-selector')?.addEventListener('click',e=>e.target.closest('.brand-chip')?.classList.toggle('active'));
document.querySelector('#update-query')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();const aliases={'Martin Audio':['martin'],'Biamp':['biamp'],'Shure':['shure'],'Allen & Heath':['allen','a&h','a/h'],'WyreStorm':['wyrestorm','wyrestrom'],'Lumens':['lumens'],'Crestron':['crestron'],'EM Acoustics':['em acoustics','em acoustic'],'Yamaha':['yamaha']};const matches=Object.entries(aliases).filter(([,words])=>words.some(w=>q.includes(w))).map(([brand])=>brand);if(matches.length)document.querySelectorAll('.brand-chip').forEach(chip=>chip.classList.toggle('active',matches.includes(chip.dataset.brand)))});
document.querySelector('#scan-updates')?.addEventListener('click',()=>{const selected=[...document.querySelectorAll('.brand-chip.active')].map(x=>x.dataset.brand);pendingUpdates=selected.flatMap(b=>brandPacks[b].map(x=>({...x,updatedAt:new Date().toISOString(),source:'Curated demo pack'})));document.querySelector('#update-preview').className='update-preview ready';document.querySelector('#update-preview').innerHTML=`<div class="update-stat"><span>Найдено моделей</span><strong>${pendingUpdates.length}</strong></div><div class="update-brands">${selected.map(b=>`<span>${b} · ${brandPacks[b].length}</span>`).join('')}</div>`;document.querySelector('#apply-updates').disabled=!pendingUpdates.length});
document.querySelector('#update-form')?.addEventListener('submit',e=>{e.preventDefault();if(!pendingUpdates.length)return;const result=mergeEquipment(pendingUpdates);document.querySelector('#update-dialog').close();toast(`База обновлена: +${result.added}, изменено ${result.updated}`)});

function agentReply(question=''){
  const q=question.toLowerCase();
  const theatre=document.querySelector('#space-type')?.value==='theatre';
  if(theatre&&(q.includes('театр')||q.includes('зал')||q.includes('проект')))return 'Для театра сформирован полный тракт: сценические входы → FOH-консоль → резервируемая Dante-сеть → усилители-контроллеры → L/R массив, сабвуферы и fills. Отдельно заложены радиосистема, антенный тракт и сценический мониторинг. До выпуска проекта нужны акустическая модель EASE/Soundvision и RF-координация.';
  if(q.includes('poe')||q.includes('питан'))return 'Для 1× MXA920 и 4× MXN5W-C рекомендую заложить не менее 196 Вт с резервом 20%. Коммутатор на 240 Вт подходит, если к нему не добавятся другие PoE-устройства.';
  if(q.includes('dante')||q.includes('сет'))return 'Все ключевые устройства поддерживают Dante. Разделите Dante и корпоративный трафик VLAN-ами, включите QoS и IGMP snooping, а для магистрали предусмотрите гигабитное соединение.';
  if(q.includes('каб')||q.includes('соедин'))return 'Для сетевых линий используйте экранированный CAT6A. USB-линию длиннее штатного кабеля лучше реализовать активным USB-over-CAT комплектом. Кабельный журнал уже сформирован в разделе «Схемы».';
  if(q.includes('цена')||q.includes('бюдж'))return 'Текущая ориентировочная стоимость BOM — 1,684 млн ₽ без учёта логистики и резерва. Для КП стоит добавить монтаж, ПНР и 7–10% проектного резерва.';
  return 'По текущему проекту вижу рабочую архитектуру: потолочный микрофон → DSP/AEC → Dante-сеть → PoE-громкоговорители. До выпуска КП нужно подтвердить PoE-бюджет, длину USB-линии и требования клиента к резервированию.';
}
function addAgentMessage(text,title='Рекомендация'){const stream=document.querySelector('#chat-stream');stream.insertAdjacentHTML('beforeend',`<div class="agent-message"><span>✦</span><div><strong>${title}</strong><p>${text}</p></div></div>`);stream.scrollTop=stream.scrollHeight}
document.querySelector('#analyze-project')?.addEventListener('click',()=>{const theatre=document.querySelector('#space-type')?.value==='theatre';addAgentMessage(theatre?'Театральная архитектура собрана полностью. До рабочего проекта нужно подтвердить: геометрию и акустику зала; нагрузку и точки подвеса; RF-частоты для радиосистем; резервирование primary/secondary Dante; состав микрофонного парка и требования райдера.':'Нашёл 2 пункта для уточнения: подтвердите реальный PoE-бюджет коммутатора с резервом 20%; проверьте длину USB-линии от стола до стойки. Dante-совместимость и наличие AEC подтверждены.',theatre?'Анализ театра · 74/100':'Анализ завершён · 82/100')});
document.querySelector('#agent-form')?.addEventListener('submit',e=>{e.preventDefault();const input=document.querySelector('#agent-question'),q=input.value.trim();if(!q)return;document.querySelector('#chat-stream').insertAdjacentHTML('beforeend',`<div class="user-message"><div><p>${q.replace(/[<>]/g,'')}</p></div></div>`);input.value='';setTimeout(()=>addAgentMessage(agentReply(q)),250)});

const solutionTemplates=[
  {icon:'◉',type:'meeting',name:'Переговорная · 12–20 мест',text:'Потолочный микрофон, AEC/DSP, USB и PoE/Dante акустика.',count:'6 позиций',time:'5 минут'},
  {icon:'♬',type:'theatre',name:'Театр · большой зал',text:'FOH, stage I/O, радиосистема, L/R, fills, сабвуферы и мониторинг.',count:'13 систем',time:'12 минут'},
  {icon:'⌁',type:'conference',name:'Конференц-зал · 150 мест',text:'Президиум, делегатская система, ВКС, запись и распределение сигнала.',count:'11 систем',time:'8 минут'},
  {icon:'♪',type:'sound',name:'Малый зал звукоусиления',text:'Цифровой микшер, радиомикрофоны, DSP, акустика и сеть.',count:'9 позиций',time:'7 минут'},
  {icon:'▣',type:'education',name:'Учебная аудитория',text:'Захват преподавателя, программный звук, камеры и гибридное обучение.',count:'8 позиций',time:'6 минут'},
  {icon:'⌘',type:'wireless',name:'Радиосистема · 16 каналов',text:'Приёмники, передатчики, антенный тракт и RF-координация.',count:'7 систем',time:'5 минут'}
];
function renderSolutions(){document.querySelector('#solution-library').innerHTML=solutionTemplates.map(x=>`<article class="solution-card" data-solution="${x.type}"><span>${x.icon}</span><h3>${x.name}</h3><p>${x.text}</p><footer><span>${x.count}</span><strong>Применить · ${x.time} →</strong></footer></article>`).join('')}
document.querySelector('#solution-library')?.addEventListener('click',e=>{const card=e.target.closest('[data-solution]');if(!card)return;showView('brief');const type=card.dataset.solution;const select=document.querySelector('#space-type');select.value=type==='sound'||type==='wireless'?'conference':type;select.dispatchEvent(new Event('change'));toast('Шаблон применён к новому брифу')});

function openInfo(title,content,kicker='СИСТЕМА'){document.querySelector('#info-title').textContent=title;document.querySelector('#info-kicker').textContent=kicker;document.querySelector('#info-content').innerHTML=content;document.querySelector('#info-dialog').showModal()}
document.querySelector('#close-info')?.addEventListener('click',()=>document.querySelector('#info-dialog').close());
document.querySelector('#notifications-btn')?.addEventListener('click',()=>openInfo('Уведомления','<div class="notification-row"><span>!</span><div><strong>Проверьте PoE-бюджет</strong><small>Проект «Переговорные · Север» · сегодня</small></div></div><div class="notification-row"><span>↻</span><div><strong>Каталог готов к обновлению</strong><small>8 пакетов производителей доступны</small></div></div>'));
document.querySelector('.profile button')?.addEventListener('click',()=>openInfo('Профиль пресейла','<div class="project-detail"><div class="detail-line"><span>Инженер</span><strong>Алексей К.</strong></div><div class="detail-line"><span>Активные проекты</span><strong>8</strong></div><div class="detail-line"><span>Локальная база</span><strong>Включена</strong></div></div>','ПРОФИЛЬ'));
function openProjectEditor(id){const p=projects.find(x=>x.id===id);if(!p)return;const form=document.querySelector('#project-edit-form');form.elements.projectId.value=p.id;form.elements.name.value=p.name;form.elements.client.value=p.client;form.elements.spaceType.value=p.spaceType||'meeting';form.elements.area.value=p.area||48;form.elements.capacity.value=p.capacity||16;form.elements.budget.value=p.budget||Number(String(p.amount).replace(/\D/g,''));form.elements.status.value=p.status||'В работе';document.querySelector('#project-dialog-title').textContent=p.name;document.querySelector('#project-dialog').showModal()}
document.querySelector('#project-list')?.addEventListener('click',e=>{const row=e.target.closest('[data-project-id]');if(row)openProjectEditor(row.dataset.projectId)});
document.querySelector('#kanban')?.addEventListener('click',e=>{const card=e.target.closest('[data-project-id]');if(card)openProjectEditor(card.dataset.projectId)});
document.querySelector('#project-edit-form')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),p=projects.find(x=>x.id===f.get('projectId'));if(!p)return;Object.assign(p,{name:f.get('name'),client:f.get('client'),spaceType:f.get('spaceType'),area:Number(f.get('area')),capacity:Number(f.get('capacity')),budget:Number(f.get('budget')),amount:money(Number(f.get('budget'))),status:f.get('status')});saveProjects();renderProjects();renderKanban();document.querySelector('#project-dialog').close();toast('Изменения проекта сохранены')});
document.querySelector('#continue-project')?.addEventListener('click',()=>{const form=document.querySelector('#project-edit-form'),p=projects.find(x=>x.id===form.elements.projectId.value);if(!p)return;currentProjectId=p.id;step=1;document.querySelector('#space-type').value=p.spaceType||'meeting';document.querySelector('#space-type').dispatchEvent(new Event('change'));document.querySelector('#brief-name').value=p.name;document.querySelector('#brief-client').value=p.client;document.querySelector('#brief-area').value=p.area||48;document.querySelector('#brief-capacity').value=p.capacity||16;document.querySelector('#brief-budget').value=p.budget||0;if(p.audio)document.querySelector('#preferred-audio').value=p.audio;if(p.video)document.querySelector('#preferred-video').value=p.video;if(p.camera)document.querySelector('#preferred-camera').value=p.camera;updateStep();document.querySelector('#project-dialog').close();showView('brief')});
document.querySelector('#delete-project')?.addEventListener('click',()=>{const id=document.querySelector('#project-edit-form').elements.projectId.value;projects=projects.filter(x=>x.id!==id);saveProjects();renderProjects();renderKanban();document.querySelector('#project-dialog').close();toast('Проект удалён')});

function proposalHTML(){const name=document.querySelector('#brief-name').value||'AV-решение';const total=activeBom.reduce((s,x)=>s+Number(String(x.price).replace(/\D/g,'')),0);const rows=activeBom.map((x,i)=>`<tr><td>${i+1}</td><td><strong>${x.model}</strong><br>${x.title}</td><td>${x.brand||''}</td><td>${x.qty}</td><td>${x.price}</td></tr>`).join('');return `<div class="proposal-cover"><small>AV MULTIMEDIA · КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ</small><h1>${name}</h1><div class="proposal-meta"><span>Версия 1.0</span><span>${new Date().toLocaleDateString('ru-RU')}</span><span>Предварительный расчёт</span></div></div><h2>Состав решения</h2><table class="proposal-table"><thead><tr><th>№</th><th>Оборудование</th><th>Бренд</th><th>Кол-во</th><th>Стоимость</th></tr></thead><tbody>${rows}</tbody></table><div class="proposal-total">Итого: <strong>${money(total)}</strong></div><p class="proposal-note">Стоимость ориентировочная и требует подтверждения наличия, сроков поставки и курса. Монтажные материалы и строительные работы уточняются после обследования объекта.</p>`}
function openProposal(){document.querySelector('#proposal-preview').innerHTML=proposalHTML();document.querySelector('#proposal-dialog').showModal()}
document.querySelector('#quick-proposal')?.addEventListener('click',openProposal);document.querySelector('#create-proposal')?.addEventListener('click',openProposal);document.querySelector('#close-proposal')?.addEventListener('click',()=>document.querySelector('#proposal-dialog').close());document.querySelector('#print-proposal')?.addEventListener('click',()=>window.print());document.querySelector('#download-proposal')?.addEventListener('click',()=>{const doc=`<!doctype html><meta charset="utf-8"><title>Коммерческое предложение</title><style>body{font:14px Arial;max-width:900px;margin:40px auto}table{width:100%;border-collapse:collapse}th,td{padding:9px;border-bottom:1px solid #ddd;text-align:left}</style>${proposalHTML()}`;const url=URL.createObjectURL(new Blob([doc],{type:'text/html'}));const a=document.createElement('a');a.href=url;a.download='commercial-proposal.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Коммерческое предложение подготовлено')});

renderProjects(); renderKanban(); renderBom(); updateStep(); renderDiagram(); renderSolutions(); initEquipment();
