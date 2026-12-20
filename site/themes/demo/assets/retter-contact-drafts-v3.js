
/* RETTER contact drafts and Berlin tariff default */
(() => {
  const root = document.querySelector('#preisrechner');
  const form = root?.querySelector('.calc-form');
  const actions = root?.querySelector('.calc-actions');
  const wa = actions?.querySelector('a[href^="https://wa.me/"]');
  const period = form?.elements.namedItem('period');
  const result = root?.querySelector('#retter-calc-result');
  if (!form || !actions || !wa || !period || !result || root.querySelector('.rtr-sms-draft')) return;
  const number = wa.getAttribute('href').match(/^https:\/\/wa\.me\/(\d{7,15})(?:[/?#]|$)/)?.[1];
  if (!number) return;
  const lng = document.documentElement.lang.slice(0,2);
  const c = ({
    de:['Hallo RETTER!','Leistung','PLZ / Ortsteil','Wunschtermin','Tarifzeit','Preis laut Rechner','Noch nicht berechnet','Anfrage, noch kein bestätigter Termin.','Text kopieren','Kopiert','Falls die SMS-App den Text nicht übernimmt, können Sie ihn kopieren.','Anfahrt und Material ggf. separat','Berlin'],
    ru:['Здравствуйте, RETTER!','Услуга','Индекс / район','Желаемые дата и время','Время по тарифу','Цена по калькулятору','Пока не рассчитана','Это запрос, время ещё не подтверждено.','Скопировать текст','Скопировано','Если приложение SMS не подставит текст, его можно скопировать.','Выезд и материалы могут оплачиваться отдельно','Берлин'],
    en:['Hello RETTER!','Service','Postcode / area','Preferred date and time','Tariff time','Calculator price','Not calculated yet','This is a request, not a confirmed appointment.','Copy message','Copied','If your SMS app leaves the message blank, you can copy it.','Travel and materials may cost extra','Berlin'],
  })[lng] || null;
  if (!c) return;
  const field = key => form.elements.namedItem(key);
  const value = key => field(key)?.value || '';
  const pick = key => {
    const control = field(key);
    return control && !control.disabled && control.value ? control.selectedOptions?.[0]?.textContent.trim() || '' : '';
  };
  const make = (tag, cls, label) => {
    const el = document.createElement(tag); el.className = cls; el.textContent = label;
    return el;
  };
  const sms = make('a','button outline rtr-sms-draft','SMS');
  const clip = make('button','rtr-copy-draft',c[8]); clip.type = 'button';
  const fallback = make('p','rtr-message-fallback','');
  fallback.append(document.createTextNode(c[10]+' '),clip);
  const manual = make('textarea','rtr-manual-draft',''); manual.readOnly=true; manual.hidden=true; manual.rows=5; manual.setAttribute('aria-label',c[5]);
  const style = make('style','', '#preisrechner .calc-actions{flex-wrap:wrap} #preisrechner .rtr-message-fallback{margin:.5rem 0;color:inherit;font-size:.81rem} #preisrechner .rtr-copy-draft{font:inherit;text-decoration:underline;color:inherit;background:transparent;border:0;padding:0;cursor:pointer} #preisrechner .rtr-manual-draft:not([hidden]){display:block;width:100%;margin:.5rem 0;box-sizing:border-box}');
  actions.append(' ',sms); actions.after(fallback,manual,style);
  const berlinClock = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function localNow() {
    return Object.fromEntries(berlinClock.formatToParts(new Date()).map(x=>[x.type,x.value]));
  }
  function holidays(y, state) {
    const a=y%19,b=Math.floor(y/100),d=Math.floor(b/4),f=Math.floor((b+8)/25);
    const g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,z=y%100;
    const l=(32+2*(b%4)+2*Math.floor(z/4)-h-z%4)%7,m=Math.floor((a+11*h+22*l)/451);
    const v=h+l-7*m+114,easter=Date.UTC(y,Math.floor(v/31)-1,(v%31)+1);
    const offsets=state==='brandenburg'?[-2,0,1,39,49,50]:[-2,1,39,50];
    return new Set(['01-01','05-01','10-03','12-25','12-26',state==='brandenburg'?'10-31':'03-08',
      ...offsets.map(n=>new Date(easter+n*86400000).toISOString().slice(5,10))]);
  }
  let manualPeriod=false, autoWriting=false;
  function autoPeriod() {
    if (manualPeriod || value('mode')!=='urgent') return;
    const t=localNow(), key=t.month+'-'+t.day, y=Number(t.year);
    const group=field('area')?.selectedOptions?.[0]?.parentElement?.label || '';
    const district=value('area');
    const state=/brandenburg|бранденбург/i.test(group)||['teltow','kleinmachnow','stahnsdorf','potsdam'].includes(district)?'brandenburg':'berlin';
    const special=new Date(Date.UTC(y,Number(t.month)-1,Number(t.day))).getUTCDay()===0 || holidays(y,state).has(key);
    const night=Number(t.hour)<8 || Number(t.hour)>=20;
    const next=(special?'special':'regular')+(night?'Night':'Day');
    if(period.value!==next && [...period.options].some(o=>o.value===next)){
      autoWriting=true;
      try {period.value=next;period.dispatchEvent(new Event('input',{bubbles:true}));}
      finally {autoWriting=false;}
    }
  }
  function updateDrafts() {
    let appointment=value('mode')==='appointment';
    let job=appointment?(pick(value('job'))||pick('job')):(pick('type')||pick('item'));
    const details=(appointment?[]:value('item')==='car'?[pick('carMake'),value('carModel').trim(),pick('carYear')]:[pick('construction'),pick('brand'),pick('profile'),pick('grade'),pick('method'),pick('cylinder')]).filter(Boolean);
    let place=[/^\d{5}$/.test(value('postcode'))?value('postcode'):'',value('area')==='other'?'':pick('area')].filter(Boolean).join(' / ');
    const date=value('appt_date');
    const t=localNow();
    const timing=appointment?[date?date.split('-').reverse().join('.'): '',value('appt_time')].filter(Boolean).join(' '):(manualPeriod?pick('period'):[t.day+'.'+t.month+'.'+t.year,t.hour+':'+t.minute,pick('period')].filter(Boolean).join(' · '));
    const total=result.querySelector('.result-price')?.textContent.trim();
    const main=result.querySelector('.result-main')?.textContent.trim();
    const label=root.querySelector('.result-label')?.textContent.trim();
    // With no single selected quote, send each displayed option with its label,
    // never a single definitive amount for an unspecified construction or area.
    let group='';
    const options=[];
    if (!total && !main) {
      for (const row of result.children) {
        if (row.classList.contains('result-group-title')) {
          group=row.textContent.trim();
        } else if (row.classList.contains('result-row')) {
          const key=row.querySelector('span')?.textContent.trim();
          const amount=row.querySelector('strong')?.textContent.trim();
          if (key && amount) options.push([group,key].filter(Boolean).join(' / ')+': '+amount);
        }
      }
    }
    const price=total||main||(options.length?[label,...options].filter(Boolean).join(' | '):c[6]);
    const suffix=total&&label?' ('+label+(appointment?'; '+c[11]:'')+')':'';
    const msg=[c[0],job&&c[1]+': '+[job,...details].join(' · '),place&&c[2]+': '+place,timing&&(appointment?c[3]:c[4])+': '+timing+' ('+c[12]+')',c[5]+': '+price+suffix,appointment&&c[7]].filter(Boolean).join('\n');
    const encoded=encodeURIComponent(msg);
    wa.href='https://wa.me/'+number+'?text='+encoded;
    const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
    sms.href='sms:+'+number+(apple?'&body=':'?body=')+encoded;
    if(manual.value!==msg)manual.value=msg;
    return msg;
  }
  for(const event of ['input','change']) period.addEventListener(event,()=>{if(!autoWriting)manualPeriod=true;});
  const refresh=()=>{autoPeriod();updateDrafts();};
  form.addEventListener('input',refresh);
  form.addEventListener('change',refresh);
  new MutationObserver(updateDrafts).observe(result,{childList:true,subtree:true,characterData:true});
  root.querySelector('.calc-postcode-matches')?.addEventListener('click',refresh);
  for (const link of [wa,sms]) link.addEventListener('click',refresh,{capture:true});
  clip.addEventListener('click',async()=>{
    const msg=updateDrafts();
    try {await navigator.clipboard.writeText(msg);clip.textContent=c[9];setTimeout(()=>{clip.textContent=c[8];},1800);}
    catch {manual.hidden=false;manual.focus();manual.select();}
  });
  refresh();
})();
;(() => {
  const shapes = {
    toothed:'<circle cx="9" cy="12" r="6"/><path d="M15 9h21v6h-3l-2 3-3-3-3 3-3-3h-7"/><path d="M8 12h1"/>',
    dimple:'<rect x="3" y="6" width="12" height="12" rx="4"/><path d="M15 8h19l3 4-3 4H15"/><circle cx="20" cy="11" r="1"/><circle cx="25" cy="13" r="1"/><circle cx="30" cy="11" r="1"/>',
    cruciform:'<circle cx="8" cy="12" r="5"/><path d="M13 11h10m-10 2h10m5-9h4v6h6v4h-6v6h-4v-6h-6v-4h6z"/>',
    singleBit:'<circle cx="8" cy="10" r="5"/><path d="M13 10h22m-9 0v8h4v-3h2v3h3v-8"/>',
    doubleBit:'<circle cx="8" cy="12" r="5"/><path d="M13 12h22m-11 0V5h4v3h3V5h4v14h-4v-3h-3v3h-4v-7"/>',
    fork:'<circle cx="8" cy="12" r="5"/><path d="M13 10h9V6h14v4H26v4h10v4H22v-4h-9"/>',
    unknown:'<circle cx="20" cy="12" r="9"/><path d="M17 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01"/>'
  };
  const labels = {
    de:['Welche Form hat Ihr Schlüssel?', 'Wählen Sie das Bild, das Ihrem Schlüssel am ähnlichsten sieht.', 'Nicht sicher', 'Die Marke steht oft vorne am Zylinder.', 'Die Form verrät nicht die Sicherheitsklasse. Wenn Sie sie nicht kennen, wählen Sie „Klasse nicht bekannt“.'],
    ru:['Как выглядит ваш ключ?', 'Выберите рисунок, который больше всего похож на ваш ключ.', 'Не знаю', 'Марку часто можно найти на лицевой стороне цилиндра.', 'По форме ключа класс защиты не определить. Если не знаете класс, так и укажите.'],
    en:['What does your key look like?', 'Choose the picture that looks most like your key.', 'Not sure', 'The brand is often marked on the front of the cylinder.', 'The key shape doesn’t tell you the security grade. If you don’t know it, select the unknown option.']
  };
  function enhance(select) {
    const original = select.closest('label');
    const context = select.closest('.calc-locked');
    const form = select.form;
    if (!original || !context || !form || context.querySelector('.rtr-key-guide')) return;
    const t = labels[document.documentElement.lang.slice(0,2)] || labels.de;
    const box = document.createElement('div');
    box.className = 'rtr-key-guide';
    box.setAttribute('role','group');
    box.setAttribute('aria-label',t[0]);
    const title = document.createElement('strong');
    const help = document.createElement('p');
    const grid = document.createElement('div');
    grid.className = 'rtr-key-grid';
    title.textContent = t[0];
    help.textContent = t[1];
    box.append(title,help,grid);
    const buttons = [];
    const sync = () => buttons.forEach(b => b.setAttribute('aria-pressed',String(b.value === select.value)));
    for (const opt of select.options) {
      if (!Object.hasOwn(shapes,opt.value)) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.value = opt.value;
      button.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+shapes[opt.value]+'</svg>';
      const label = document.createElement('span');
      label.textContent = opt.value === 'unknown' ? t[2] : opt.text;
      button.append(label);
      button.addEventListener('click', () => {
        if (select.disabled) return;
        select.value = opt.value;
        select.dispatchEvent(new Event('input',{bubbles:true}));
        select.dispatchEvent(new Event('change',{bubbles:true}));
      });
      buttons.push(button);
      grid.append(button);
    }
    if (buttons.length !== select.options.length - 1) return;
    if (!document.getElementById('rtr-key-style')) {
      const css = document.createElement('style');
      css.id = 'rtr-key-style';
      css.textContent = '.calc-locked .rtr-key-guide{grid-column:1/-1;min-width:0}.rtr-key-guide>strong{display:block;font:inherit;font-weight:700}.rtr-key-guide>p,.calc-locked .rtr-key-brand-tip{font-size:.82rem;margin:3px 0 7px;color:var(--muted,#555)}.rtr-key-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.rtr-key-grid button{display:flex;align-items:center;text-align:start;gap:6px;min-width:0;min-height:44px;padding:5px 7px;border:1px solid #b5b5b5;border-radius:8px;color:#242424;background:#fff;font:inherit;font-size:.81rem;line-height:1.2;cursor:pointer}.rtr-key-grid button[aria-pressed="true"]{border-color:#a51d27;box-shadow:inset 0 0 0 1px #a51d27;background:#fff2f3;color:#7e1520}.rtr-key-grid button:focus-visible{outline:2px solid #a51d27;outline-offset:2px}.rtr-key-grid svg{width:30px;height:20px;flex:none}.rtr-key-grid span{min-width:0;overflow-wrap:anywhere}.calc-locked label.rtr-key-original{display:none!important}.calc-locked .rtr-key-grade-tip{grid-column:1/-1;font-size:.82rem;color:var(--muted,#555);margin:0}';
      document.head.append(css);
    }
    original.after(box);
    original.classList.add('rtr-key-original');
    const brand = context.querySelector('select[name="brand"]')?.closest('label');
    if (brand) {
      const tip = document.createElement('span');
      tip.className = 'rtr-key-brand-tip';
      tip.textContent = t[3];
      brand.append(tip);
    }
    const grade = context.querySelector('select[name="grade"]')?.closest('label');
    if (grade) {
      const tip = document.createElement('p');
      tip.className = 'rtr-key-grade-tip';
      tip.textContent = t[4];
      grade.after(tip);
    }
    form.addEventListener('input',sync);
    form.addEventListener('change',sync);
    form.addEventListener('reset',()=>queueMicrotask(sync));
    sync();
  }
  function init() {
    document.querySelectorAll('.calc-locked select[name="profile"]').forEach(enhance);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
