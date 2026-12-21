const words={
ru:['Установка','Обновления','Сообщество','Выживайте вместе в The Long Dark. Бесплатный кооперативный мод для режима «Выживание».','Скачать бесплатно','Как играть','2–4 игрока','Один общий мир','Голосовой чат','Удерживайте V','Сохранения','Продолжайте с места остановки','Бета 1.4.0 для The Long Dark 2.61 (191146). Обновите все ПК и выберите добычу в «Правилах мира». Места гостей закреплены за адресами Radmin VPN. Проверены четыре локальных клиента, тест на четырёх ПК ещё нужен. При выходе из дома может исчезнуть пол. Если это произошло, не сохраняйтесь вручную и перезайдите.','Все версии и контрольные суммы','Идеи на обсуждении','Передача вещей прямо в руки, помощь раненому и резервные копии сохранений. Голосуйте в Discord или делитесь идеями на GitHub.','Предложить идею','Найдите напарника','Сообщить об ошибке','Неофициальный проект сообщества. Сюжетная кампания не поддерживается.','Скачивания лаунчера с GitHub, включая повторные',
'Каждому нужна своя Steam-копия игры на Windows x64 и около 4,3 ГБ свободного места. Запустите игру, закройте её и сделайте копию сохранений.',
'Установите Radmin VPN и одинаковую версию лаунчера. Выберите tld.exe и нажмите «Установить». Лаунчер создаст отдельную копию. При запросе установите .NET Runtime 6 x64.',
'Проверьте папку Plugins в копии. Если нет AudioCore.dll, добавьте его из выпуска 3.1.5. Оставьте Steam открытым и нажмите «Играть».',
'Подключитесь к одной частной сети Radmin VPN. Хост создаёт тестовый мир через меню мультиплеера. Друг выбирает подключение и вводит VPN-адрес хоста. Передавайте адрес в личке.',
'Для пропуска времени голосуйте Y или N. Закройте контейнеры, сохранитесь в меню паузы и дождитесь подтверждения. В следующий раз мир загружает тот же хост.'],
uk:['Встановлення','Оновлення','Спільнота','Виживайте разом у The Long Dark. Безкоштовний кооперативний мод для режиму «Виживання».','Завантажити','Як грати','2–4 гравці','Один спільний світ','Голосовий чат','Утримуйте V','Збереження','Продовжуйте з місця зупинки','Бета 1.4.0 для The Long Dark 2.61 (191146). Оновіть усі ПК та оберіть здобич у меню «Правила світу». Місця гостей закріплені за адресами Radmin VPN. Перевірено чотири локальні клієнти, тест на чотирьох ПК ще потрібен. Якщо після виходу з будинку зникла підлога, не зберігайте гру вручну й зайдіть знову.','Усі версії та контрольні суми','Ідеї для обговорення','Передача речей з рук у руки, допомога пораненому й резервні копії збережень. Голосуйте в Discord або діліться ідеями на GitHub.','Запропонувати ідею','Знайдіть напарника','Повідомити про помилку','Неофіційний проєкт спільноти. Сюжетна кампанія не підтримується.','Завантаження лаунчера з GitHub, включно з повторними',
'Кожному потрібна власна Steam-копія гри на Windows x64 і близько 4,3 ГБ вільного місця. Запустіть гру, закрийте її та зробіть резервну копію збережень.',
'Встановіть Radmin VPN й однакову версію лаунчера. Виберіть tld.exe і натисніть «Встановити». Лаунчер створить окрему копію. За потреби встановіть .NET Runtime 6 x64.',
'Перевірте папку Plugins у копії. Якщо бракує AudioCore.dll, додайте його з випуску 3.1.5. Залиште Steam відкритим і натисніть «Грати».',
'Приєднайтеся до однієї приватної мережі Radmin VPN. Хост створює тестовий світ у меню мультиплеєра. Напарник обирає підключення та вводить VPN-адресу хоста. Надсилайте її приватно.',
'Голосуйте за пропуск часу клавішами Y або N. Закрийте контейнери, збережіть гру в меню паузи й дочекайтеся підтвердження. Наступного разу світ завантажує той самий хост.'],
en:['Setup','Updates','Community','Survive the Canadian wilderness together. A free 2–4 player mod for The Long Dark’s Survival mode.','Download free','How to play','2–4 players','One shared world','Voice chat','Hold V to talk','Persistent saves','Pick up where you left off','Beta 1.4.0 for The Long Dark 2.61 (191146). Update all PCs and choose loot in World rules. Guest slots are tied to Radmin VPN addresses. Four local clients tested. Four-PC testing is still needed. If the floor disappears after leaving a building, avoid manual saves and rejoin.','All versions and checksums','Ideas up for discussion','Hand items to a teammate, revive an injured friend or back up saves automatically. Vote on Discord or suggest a feature on GitHub.','Share an idea','Find a partner','Report a bug','Unofficial community project. Story mode is not supported.','GitHub launcher downloads, including repeats',
'Each player needs their own Steam copy on Windows x64 and about 4.3 GB of free space. Run the game once, close it and back up your saves.',
'Install Radmin VPN and the same launcher version on all PCs. Choose tld.exe and click Install to create a separate copy. Install .NET Runtime 6 x64 if prompted.',
'Check the Plugins folder in the modded copy. If AudioCore.dll is missing, add it from release 3.1.5. Keep Steam open and click Play.',
'Join the same private Radmin VPN network. The host starts a test world in Multiplayer. The guest selects Join and enters the host’s VPN address. Share it privately.',
'Vote Y or N on time skips. Close containers, select Save in the pause menu and wait for confirmation. The same host loads the world next time.']};
const el=id=>document.getElementById(id);
let lang,total;
function stats(){if(total!=null)el('count').textContent=words[lang][20]+' — '+total.toLocaleString(lang)}
const tips={
ru:['♡ Поддержать Fakysikk','Добровольная благодарность автору. Мод полностью бесплатный. Перевод не даёт бонусов или раннего доступа.','Скопировать адрес','Только USDT в сети TON. QR-код содержит только адрес. Перед отправкой проверьте сеть, валюту и адрес в кошельке.','Скопировано','Скопируйте адрес вручную'],
uk:['♡ Підтримати Fakysikk','Добровільна подяка автору. Мод повністю безкоштовний. Переказ не дає бонусів чи раннього доступу.','Скопіювати адресу','Лише USDT у мережі TON. QR-код містить тільки адресу. Перед переказом перевірте мережу, валюту й адресу в гаманці.','Скопійовано','Скопіюйте адресу вручну'],
en:['♡ Support Fakysikk','Tips are optional. The mod is free for everyone. There are no perks or early access for tipping.','Copy address','Only send USDT on the TON network. The QR code contains the address only. Check the network, token and address in your wallet before sending.','Copied','Copy the address manually']
};
el('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(el('address').textContent);el('feedback').textContent=tips[lang][4]}
 catch{el('feedback').textContent=tips[lang][5]}
};
function show(l){
 el('feedback').textContent='';
 document.querySelectorAll('[data-tip]').forEach(x=>x.textContent=tips[l][x.dataset.tip]);
 lang=l;document.documentElement.lang=l;
 document.querySelectorAll('[data-i]').forEach(x=>x.textContent=words[l][x.dataset.i]);
 document.querySelectorAll('.langs button').forEach(x=>x.setAttribute('aria-pressed',x.lang===l));
 el('steps').replaceChildren(...words[l].slice(21).map(t=>Object.assign(document.createElement('li'),{textContent:t})));
 el('zoom').href=el('preview').src=l+'.png';stats()
}
document.querySelectorAll('.langs button').forEach(x=>x.onclick=()=>{show(x.lang);history.replaceState(null,'','?lang='+x.lang+location.hash)});
let requested=new URLSearchParams(location.search).get('lang');
show(Object.hasOwn(words,requested)?requested:'ru');
const repo='ap9249570-web/Rust-Sky-EU', base='https://github.com/'+repo+'/releases/';
async function load(){
 let items=[];
 for(let page=1;page<=10;page++){
 const res=await fetch('https://api.github.com/repos/'+repo+'/releases?per_page=100&page='+page);
 if(!res.ok)return;
 const rows=await res.json();
 for(const r of rows){
 const a=r.assets.find(x=>x.name==='Rust-Sky-EU.exe'&&x.state==='uploaded'&&x.browser_download_url.startsWith(base+'download/'));
 if(!r.draft&&a)items.push({a,r,label:r.tag_name+(r.prerelease?' Beta':'')})
 }
 if(rows.length<100)break
 }
 if(!items.length)return;
 items.sort((x,y)=>Date.parse(y.r.published_at)-Date.parse(x.r.published_at));
 const {a,label}=items[0];el('download').href=a.browser_download_url;
 document.querySelector('.ver').textContent=label;
 el('size').textContent=(a.size/1048576).toFixed(1)+' MB';
 total=items.reduce((sum,x)=>sum+x.a.download_count,0);stats();
 el('versions').replaceChildren(...items.slice(0,4).map(x=>Object.assign(document.createElement('a'),{href:base+'tag/'+encodeURIComponent(x.r.tag_name),textContent:x.label+' ↗'})))
}
load().catch(()=>{});
