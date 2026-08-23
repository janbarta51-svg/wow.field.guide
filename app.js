const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const qlink=id=>`<a href="https://www.wowhead.com/classic/quest=${id}" data-wowhead="quest=${id}" data-wh-rename-link="true" target="_blank" rel="noopener">Quest #${id}</a>`;
const ilink=(id,name)=>`<a href="https://www.wowhead.com/classic/item=${id}" data-wowhead="item=${id}" target="_blank" rel="noopener">${esc(name)}</a>`;
const slink=(id,name)=>id?`<a href="https://www.wowhead.com/classic/spell=${id}" data-wowhead="spell=${id}" target="_blank" rel="noopener">${esc(name)}</a>`:esc(name);
const nlink=(id,name)=>`<a href="https://www.wowhead.com/classic/npc=${id}" data-wowhead="npc=${id}" target="_blank" rel="noopener">${esc(name)}</a>`;

const PARTY_SPELL_IDS = {
  'Battle Shout':6673,'Demoralizing Shout':1160,'Thunder Clap':6343,'Sunder Armor':7386,'Hamstring':1715,'Disarm':676,'Intimidating Shout':5246,'Intercept':20252,'Shield Bash':72,'Pummel':6552,'Heroic Strike':78,'Rend':772,'Overpower':7384,'Cleave':845,'Execute':5308,'Slam':1464,'Whirlwind':1680,'Taunt':355,'Challenging Shout':1161,'Shield Block':2565,'Shield Wall':871,'Berserker Rage':18499,'Retaliation':20230,'Recklessness':1719,
  'Power Word: Fortitude':1243,'Inner Fire':588,'Shadow Protection':976,'Power Word: Shield':17,'Shadow Word: Pain':589,'Dispel Magic':527,'Psychic Scream':8122,'Shackle Undead':9484,'Mind Control':605,'Smite':585,'Mind Blast':8092,'Holy Fire':14914,'Mind Flay':15407,'Lesser Heal':2050,'Heal':2054,'Greater Heal':2060,'Flash Heal':2061,'Renew':139,'Prayer of Healing':596,'Resurrection':2006,'Fade':586,'Abolish Disease':552,
  'Devotion Aura':465,'Blessing of Might':19740,'Blessing of Wisdom':19742,'Blessing of Protection':1022,'Retribution Aura':7294,'Concentration Aura':19746,'Shadow Resistance Aura':19876,'Frost Resistance Aura':19888,'Fire Resistance Aura':19891,'Judgement':20271,'Seal of the Crusader':21082,'Hammer of Justice':853,'Turn Undead':2878,'Exorcism':879,'Consecration':26573,'Hammer of Wrath':24275,'Holy Light':635,'Flash of Light':19750,'Cleanse':4987,'Purify':1152,'Lay on Hands':633,'Divine Protection':498,'Divine Shield':642,'Redemption':7328,'Righteous Fury':25780,
  'Mark of the Wild':1126,'Thorns':467,'Faerie Fire':770,'Demoralizing Roar':99,'Entangling Roots':339,'Hibernate':2637,'Bash':5211,'Moonfire':8921,'Wrath':5176,'Starfire':2912,'Claw':1082,'Rake':1822,'Shred':5221,'Swipe':779,'Maul':6807,'Healing Touch':5185,'Rejuvenation':774,'Regrowth':8936,'Tranquility':740,'Rebirth':20484,'Remove Curse':2782,'Abolish Poison':2893,'Innervate':29166,'Bear Form':5487,'Cat Form':768,'Dire Bear Form':9634,
  'Arcane Intellect':1459,'Dampen Magic':604,'Amplify Magic':1008,'Frost Armor':168,'Ice Armor':7302,'Frostbolt':116,'Scorch':2948,'Polymorph':118,'Frost Nova':122,'Counterspell':2139,'Fireball':133,'Arcane Missiles':5143,'Fire Blast':2136,'Arcane Explosion':1449,'Blizzard':10,'Flamestrike':2120,'Remove Lesser Curse':475,'Conjure Food':587,'Conjure Water':5504,'Blink':1953,'Evocation':12051,'Mana Shield':1463,'Detect Magic':2855,
  'Aspect of the Hawk':13165,'Trueshot Aura':19506,'Hunter’s Mark':1130,"Hunter's Mark":1130,'Serpent Sting':1978,'Scorpid Sting':3043,'Viper Sting':3034,'Wing Clip':2974,'Concussive Shot':5116,'Freezing Trap':1499,'Frost Trap':13809,'Scatter Shot':19503,'Intimidation':19577,'Arcane Shot':3044,'Multi-Shot':2643,'Aimed Shot':19434,'Raptor Strike':2973,'Volley':1510,'Feign Death':5384,'Mend Pet':136,'Misdirection':34477,'Aspect of the Cheetah':5118,'Aspect of the Pack':13159,'Track Humanoids':19883,
  'Expose Armor':8647,'Crippling Poison':3408,'Mind-numbing Poison':5761,'Wound Poison':13219,'Gouge':1776,'Sap':6770,'Kick':1766,'Cheap Shot':1833,'Kidney Shot':408,'Blind':2094,'Sinister Strike':1752,'Backstab':53,'Eviscerate':2098,'Rupture':1943,'Garrote':703,'Ambush':8676,'Slice and Dice':5171,'Evasion':5277,'Sprint':2983,'Vanish':1856,'Feint':1966,'Distract':1725,'Stealth':1784,
  'Strength of Earth Totem':8075,'Grace of Air Totem':8835,'Windfury Totem':8512,'Mana Spring Totem':5675,'Stoneskin Totem':8071,'Flametongue Totem':8227,'Frost Shock':8056,'Earth Shock':8042,'Earthbind Totem':2484,'Stoneclaw Totem':5730,'Lightning Bolt':403,'Chain Lightning':421,'Flame Shock':8050,'Fire Nova Totem':1535,'Magma Totem':8190,'Healing Wave':331,'Lesser Healing Wave':8004,'Chain Heal':1064,'Cure Poison':526,'Cure Disease':2870,'Poison Cleansing Totem':8166,'Disease Cleansing Totem':8170,'Tremor Totem':8143,'Ancestral Spirit':2008,
  'Demon Skin':687,'Demon Armor':706,'Curse of Weakness':702,'Curse of Recklessness':704,'Curse of Elements':1490,'Curse of Shadow':17862,'Corruption':172,'Fear':5782,'Howl of Terror':5484,'Banish':710,'Seduction':6358,'Shadow Bolt':686,'Immolate':348,'Searing Pain':5676,'Rain of Fire':5740,'Hellfire':1949,'Life Tap':1454,'Health Funnel':755,'Create Healthstone':6201,'Soulstone Resurrection':20707,'Drain Life':689,'Detect Lesser Invisibility':132,'Eye of Kilrogg':126
};
const partySpellLink=name=>{const id=PARTY_SPELL_IDS[name];return id?`<a class="party-spell-link" href="https://www.wowhead.com/classic/spell=${id}" data-wowhead="spell=${id}" target="_blank" rel="noopener">${esc(name)}</a>`:`<a class="party-spell-link" href="https://www.wowhead.com/classic/search?q=${encodeURIComponent(name)}" target="_blank" rel="noopener">${esc(name)}</a>`;};
function refreshWowhead(){if(window.$WowheadPower&&$WowheadPower.refreshLinks)$WowheadPower.refreshLinks();}
function nav(){const b=$('.nav-toggle'),n=$('.nav');if(b&&n)b.addEventListener('click',()=>n.classList.toggle('open'));}

function renderAbilities(){
  const body=$('#abilitiesBody');if(!body)return;
  const search=$('#abilitySearch'),lvl=$('#abilityLevel'),mode=$('#abilityMode');
  const render=()=>{
    const q=search.value.toLowerCase(),max=Math.min(60,Math.max(1,+lvl.value||60));
    let data=ABILITIES.filter(a=>a.level<=max&&(`${a.name} ${a.cat} ${a.source}`.toLowerCase().includes(q)));
    if(mode&&mode.value==='latest'){
      const latest=new Map();data.forEach(a=>{const prev=latest.get(a.name);if(!prev||a.level>prev.level)latest.set(a.name,a)});data=[...latest.values()].sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name));
    }
    body.innerHTML=data.map(a=>`<tr><td><span class="level-badge">${a.level}</span></td><td>${slink(a.spell,a.name)}${a.rank?` <span class="rank">Rank ${a.rank}</span>`:''}</td><td>${esc(a.cat)}</td><td>${esc(a.source)}</td><td>${esc(a.note)}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">No abilities match the filter.</td></tr>';
    refreshWowhead();
  };
  search.addEventListener('input',render);lvl.addEventListener('input',render);if(mode)mode.addEventListener('change',render);render();
}
function renderWeapons(){const body=$('#weaponsBody');if(!body)return;body.innerHTML=WEAPONS.map(w=>`<tr class="${w.faction==='Horde'?'horde-row':''}"><td><span class="level-badge">${w.level}</span></td><td>${ilink(w.item,w.name)}</td><td><span class="tag ${w.faction.toLowerCase()}">${w.faction}</span></td><td>${esc(w.location)}</td></tr>`).join('');refreshWowhead();}
function renderDungeons(){const grid=$('#dungeonGrid');if(!grid)return;const search=$('#dungeonSearch'),pl=$('#playerLevel'),hide=$('#hideHigh');const render=()=>{const q=search.value.toLowerCase(),level=+pl.value||1;const data=DUNGEONS.filter(d=>(`${d.name} ${d.zone} ${d.finalBoss}`.toLowerCase().includes(q))&&(!hide.checked||d.rec<=level));grid.innerHTML=data.map(d=>`<article class="dungeon-card"><div class="dungeon-head"><div class="dungeon-title"><h2>${esc(d.name)}</h2><div class="zone">${esc(d.zone)}</div></div><div class="difficulty"><span class="range-pill ${level>=d.rec?'ready':''}">Recommended ${d.rec}</span><span class="range-pill">Range ${esc(d.range)}</span></div></div><div class="dungeon-meta"><div class="meta"><small>Region</small><strong>${esc(d.zone.split(',').pop().trim())}</strong></div><div class="meta"><small>Final boss</small><strong>${nlink(d.bossNpc,d.finalBoss)}</strong></div><div class="meta"><small>Boss level</small><strong class="boss-level">${d.boss}</strong></div></div><div class="quests"><h3>Alliance-eligible quests (${d.quests.length})</h3><div class="quest-list">${d.quests.map(id=>`<div class="quest-link">${qlink(id)}</div>`).join('')}</div></div></article>`).join('')||'<div class="panel empty">No dungeons match the current filters.</div>';refreshWowhead()};search.addEventListener('input',render);pl.addEventListener('input',render);hide.addEventListener('change',render);render();}


function renderNotableLoot(){
  const grid=$('#lootGrid');if(!grid)return;
  const search=$('#lootSearch'),lvl=$('#lootLevel'),hide=$('#lootHideHigh');
  const minRange=d=>+String(d.range).split('-')[0];
  const allLoot=d=>d.groups?d.groups.flatMap(g=>g.loot):d.loot;
  const render=()=>{
    const q=search.value.trim().toLowerCase(),level=Math.min(60,Math.max(1,+lvl.value||60));
    const data=NOTABLE_LOOT.filter(d=>{
      const items=allLoot(d).map(x=>x[1]).join(' ');
      return (`${d.name} ${items}`).toLowerCase().includes(q)&&(!hide.checked||minRange(d)<=level);
    });
    grid.innerHTML=data.map(d=>{
      const rangeMin=minRange(d),groups=d.groups||[{label:'Notable Loot',loot:d.loot}];
      return `<article class="loot-card ${level<rangeMin?'dimmed':''}"><div class="loot-head"><div><h2>${esc(d.name)}</h2>${d.subrange?`<div class="loot-count">${esc(d.subrange)}</div>`:''}</div><div class="loot-range"><span class="range-pill ${level>=rangeMin?'ready':''}">Recommended ${esc(d.range)}</span><span class="range-pill">${allLoot(d).length} items</span></div></div><div class="loot-body">${groups.map(g=>`<section class="loot-group"><h3 class="loot-group-title">${esc(g.label)}</h3><div class="loot-list">${g.loot.map(([id,name])=>`<div class="loot-item">${ilink(id,name)}</div>`).join('')}</div></section>`).join('')}</div></article>`;
    }).join('')||'<div class="panel empty">No loot matches the current filters.</div>';
    refreshWowhead();
  };
  search.addEventListener('input',render);lvl.addEventListener('input',render);hide.addEventListener('change',render);render();
}

const ROLE_CLASSES={tank:['Warrior','Paladin','Druid'],healer:['Paladin','Druid','Priest'],dps:Object.keys(CLASS_META)};
const GROUP_CATS=[['buff','Buffs'],['debuff','Debuffs'],['cc','Crowd Control'],['damage','Damage'],['special','Special / Utility']];
function classIcon(name){const m=CLASS_META[name];return `https://wow.zamimg.com/images/wow/icons/small/${m.icon}.jpg`;}
function classButton(name){const m=CLASS_META[name];return `<button type="button" class="class-option" data-class="${name}"><img src="${classIcon(name)}" alt=""><span style="color:${m.color}">${name}</span></button>`;}
function initClassPicker(slot){
  const role=slot.dataset.role,allowed=ROLE_CLASSES[role],button=slot.querySelector('.class-picker-button'),menu=slot.querySelector('.class-picker-menu'),hidden=slot.querySelector('.class-value');
  menu.innerHTML=allowed.map(classButton).join('');
  button.addEventListener('click',e=>{e.stopPropagation();$$('.class-picker-menu.open').filter(x=>x!==menu).forEach(x=>x.classList.remove('open'));menu.classList.toggle('open');});
  menu.addEventListener('click',e=>{const opt=e.target.closest('.class-option');if(!opt)return;const name=opt.dataset.class,m=CLASS_META[name];hidden.value=name;button.innerHTML=`<img src="${classIcon(name)}" alt=""><span style="color:${m.color}">${name}</span><span class="picker-caret">▾</span>`;menu.classList.remove('open');slot.classList.add('selected');});
}
function rankAt(levels,level){let r=0;for(const l of levels)if(l<=level)r++;return r;}
function abilitiesFor(cls,level){return (GROUP_ABILITIES[cls]||[]).map(a=>({name:a[0],category:a[1],levels:a[2],note:a[3],rank:rankAt(a[2],level)})).filter(a=>a.rank>0);}
function renderPartyMatrix(members){
  const out=$('#partyResults');
  const headers=members.map(m=>{const meta=CLASS_META[m.cls];return `<th><div class="matrix-class"><img src="${classIcon(m.cls)}" alt=""><span style="color:${meta.color}">${m.cls}</span><small>${esc(m.label)} · Lv ${m.level}</small></div></th>`}).join('');
  const rows=GROUP_CATS.map(([key,title])=>{
    const cells=members.map(m=>{const list=abilitiesFor(m.cls,m.level).filter(a=>a.category===key);return `<td>${list.length?list.map(a=>`<div class="matrix-ability ${key}"><span class="ability-name">${partySpellLink(a.name)}</span>${a.levels.length>1?`<span class="rank">Rank ${a.rank}</span>`:''}<small>${esc(a.note)}</small></div>`).join(''):'<span class="none">—</span>'}</td>`}).join('');
    return `<tr><th class="category-head"><span class="cat-dot ${key}"></span>${title}</th>${cells}</tr>`;
  }).join('');
  out.innerHTML=`<div class="matrix-summary"><strong>Group ability matrix</strong><span>${members.map(m=>`${m.label}: ${m.cls} ${m.level}`).join(' • ')}</span></div><div class="matrix-scroll"><table class="party-matrix"><thead><tr><th>Category</th>${headers}</tr></thead><tbody>${rows}</tbody></table></div>`;
  refreshWowhead();
  out.scrollIntoView({behavior:'smooth',block:'start'});
}
function renderPartyPlanner(){
  const form=$('#partyForm');if(!form)return;
  $$('.member-slot').forEach(initClassPicker);
  document.addEventListener('click',()=>$$('.class-picker-menu.open').forEach(m=>m.classList.remove('open')));
  form.addEventListener('submit',e=>{
    e.preventDefault();const members=[];let invalid=false;
    $$('.member-slot').forEach(slot=>{const cls=slot.querySelector('.class-value').value,level=Math.min(60,Math.max(1,+slot.querySelector('.member-level').value||1));slot.querySelector('.member-level').value=level;slot.classList.toggle('invalid',!cls);if(!cls)invalid=true;else members.push({cls,level,label:slot.dataset.label});});
    if(invalid){$('#partyError').textContent='Choose a class for every group slot first.';return;}$('#partyError').textContent='';renderPartyMatrix(members);
  });
}
document.addEventListener('DOMContentLoaded',()=>{nav();renderAbilities();renderWeapons();renderDungeons();renderNotableLoot();renderPartyPlanner();});
