window.J=(()=>{
const [B,H,M,I,S,[bg],awakened,raging]=JA,ids=['luffy','zoro','gon','nami','killua'],names='孫悟空 沙悟淨 豬八戒 小白龍 唐三藏'.split(' '),boss='牛魔王 紅孩兒 蜘蛛精 金翅大鵬 黃眉大王 如來考驗'.split(' '),place='火焰山 枯松澗 盤絲洞 獅駝嶺 小雷音寺 靈山'.split(' '),mobs='焰狼 鐵甲犀 三昧火童 赤焰車蛇 絲蛛 百眼蜈蚣 玄鴉 青牙神象 黃鼬 雷鼓力士 蓮花使者 護法金剛'.split(' '),skills='撼山斧 三昧真火 天羅蛛網 金羽破空 紫金鐃 佛光普照'.split(' '),taunts='老牛一斧，山也得讓路！ 我的火，連雲也能燒！ 每走一步，蛛絲便緊一分。 誰能快過我這雙金翅？ 聽見金鐃聲了嗎？ 何為取經的終點？'.split(' '),moves=['金箍橫掃 筋斗雲 大鬧天宮 法天象地','流沙斬 月牙迴旋 九曲奔流 流沙破界','天蓬擊 釘耙突進 九齒碎岩 天河傾落','龍珠閃 白龍飛渡 碧波劍 雲海龍吟','破魔速射 雙槍連射 經文彈幕 六管掃射'].map(s=>s.split(' ')),frames={},fury={},crew=[],rows=[]
function init(d){
ids.forEach((id,i)=>{let h=d.heroes[id],[idle,charge,attack,hurt]=H.slice(i*4),title='齊天大聖 捲簾大將 天蓬元帥 西海龍子 金蟬長老'.split(' ')[i];Object.assign(h,{name:names[i],title,desc:moves[i].join(' → '),styleTag:moves[i][3],avatar:idle,idle,charge,attack,hurt,ko:hurt,tier3:attack,tier4:attack});h.moves.forEach((m,k)=>Object.assign(m,{name:moves[i][Math.min(k,3)],badge:k>=2?moves[i][Math.min(k,3)]:m.badge}))})
for(const [i,id] of ['whiterose','blackrose','blacksamurai'].entries()){
 const [idle,charge,attack,hurt]=H.slice(20+i*4,24+i*4);
 Object.assign(d.heroes[id],{avatar:idle,idle,charge,attack,hurt,ko:hurt,tier3:attack,tier4:attack})
}
d.towns.slice(0,6).forEach((t,i)=>{let k=t.id,[idle,charge,attack,hurt]=B.slice(i*4,i*4+4),name=boss[i],s=skills[i],title=place[i];frames[k]=Object.fromEntries(["idle","charge","attack","hurt"].map((p,n)=>[p,awakened[4*i+n]]));fury[k]=raging.slice(i*4,i*4+4);Object.assign(d.bossMeta[k],{idle,charge,attack,hurt,ko:hurt,avatar:idle,name,title,features:s,moveName:s,cleanBg:bg});Object.assign(t,{townName:title,bossName:name,desc:taunts[i]+'　破解「'+s+'」，闖過'+title+'！',bg,avatar:idle,victoryLine:title+'試煉通過！',defeatLine:'訂正錯題，再戰'+name+'！'})
crew.push(...M.slice(i*8,i*8+8));rows.push([title,mobs[i*2],'','突襲',mobs[i*2+1],title+'由我鎮守！','破陣',taunts[i],'我來闖關，請賜教！','且接這招，'+s+'！','我已看出其中的規律！','再試一次，這回可要看仔細！','這一關，你過了。'])})
document.documentElement.style.setProperty('--palace','url('+bg+')')
}
function evo(list){ids.forEach((id,i)=>{EVO_FRAMES[id]=list[id].map((m,k)=>{m[0]=moves[i][k%4]+(k>3?'・極':'');return [H[4*i],H[4*i+2]]})})}
const labels='普通 稀有 史詩 傳說 UR'.split(' '),colors=['#c8d6e5','#67dfff','#d0a2ff','#ffd776','#ff949d'],items='白玫瑰聖劍 黑玫瑰荊棘鞭 黑武士居合刀 如意金箍棒 筋斗雲 齊天袈裟 唐三藏機關槍 錦襴袈裟 九齒釘耙 降妖寶杖 龍珠 雷電槍 海神三叉戟 火眼金睛鏡 緊箍咒 左輪手槍 經文法杖 芭蕉扇 月牙鏟 龍鱗甲 水晶劍 火焰劍 冰霜弓 櫻花刀 魔法書 佛珠 酒葫蘆 流沙甲 暗影匕首 黃金斧 熔岩錘 聖光十字架 木棍 鐵劍 竹弓 石斧 布扇 皮拳套 鐵拳套 木盾 寒月鏟 霜刃 雪魄 雙月 流沙冰輪 銀紋左輪 雙星左輪 雙持來福槍 鎮魔機槍 M61火神式機砲 紫晶杖 龍牙劍 破浪劍 龍焰刃 紫龍天劍 赤金棒 玄鐵棒 龍紋棒 天晶棒 凌霄神棒'.split(' ').map((n,i)=>{
let tier=i<40?0:(i%5)+1,r=tier?tier-1:i<4?4:i<13?3:i<25?2:i<32?1:0,h=tier?[1,4,3,0][Math.floor((i-40)/5)]:[5,6,7,0,0,0,4,4,2,1,3,,,0,0,4,4,,1,3][i],owner=[...ids,'whiterose','blackrose','blacksamurai'][h],cat=/槍|機砲|左輪/.test(n)?'槍械':/甲|袈裟|盾|拳套/.test(n)?'防具':/劍|刀|匕首|刃/.test(n)?'劍刀':/扇|珠|鏡|雲|咒|葫蘆|書/.test(n)?'法寶':'法器'
return {i,n,r,tier,owner,who:[...names,'白玫瑰','黑玫瑰','黑武士'][h]||'通用',cat,img:[...I,...S][i],cost:[5,12,25,55,120][r],bonus:r>=3?2:1}})
let result=null,get,save,hub,filter='全部',msg='',dlg
function data(){let s=get(),d=s.j17??={own:[40,45,50,55],eq:{zoro:40,killua:45,nami:50,luffy:55},u:0,l:0,f:0}
items.filter(t=>t.owner==='luffy'&&!d.own.includes(t.i)&&s.history?.filter(b=>b.stars>0).length>=need(t)).forEach(t=>d.own.push(t.i));return d}
function need(t){return t.tier?(t.tier-1)*3:[0,3,6,12,18][t.r]}
function equip(h){const d=data(), t=items[d.eq[h]];return t&&d.own.includes(t.i)&&(!t.owner||t.owner===h)?t:undefined}
function roll(){result=null;let s=get(),d=data();if(s.gachaTickets>0)s.gachaTickets--;else if(s.walletStars>=1)s.walletStars--;else return '普通券或星幣不足'
let x=Math.random(),r=++d.u>=50||x<.015?4:d.l>=19||x<.08?3:x<.25?2:x<.55?1:0;d.l=r>=3?0:d.l+1;if(r===4)d.u=0
let a=items.filter(t=>t.r===r&&t.owner!=='luffy'),rare=Math.random()<.015,p=a.filter(t=>!!t.tier===rare);let t=p[Math.floor(Math.random()*p.length)],dup=d.own.includes(t.i);result=t;if(dup)d.f+=r+1;else d.own.push(t.i);save();return labels[r]+' '+t.n+(dup?' ・碎片 +'+(r+1):' ・新取得')}
function open(pool){result=null;dlg=document.querySelector('#forge');filter='全部';msg='';draw(pool);dlg.showModal()}
function draw(pool){let s=get(),d=data(),h=s.selectedHero||'luffy',el=document.createElement('div')
dlg.innerHTML='<header><button style="float:right" id="exitJ">關閉 ×</button><strong>讀嘟會考　神兵閣</strong><p>🎟 '+(s.gachaTickets||0)+'　⭐ '+s.walletStars+'　碎片 '+d.f+'　出戰 '+(names[ids.indexOf(h)]||GAME_DATA.heroes[h]?.name)+'</p><button id="pullJ">武器扭蛋</button><button id="bookJ">圖鑑・裝備 '+d.own.length+'/60</button></header>'
dlg.querySelector('#exitJ').onclick=()=>dlg.close();dlg.onclose=()=>{save();hub()};dlg.querySelector('#pullJ').onclick=()=>draw(true);dlg.querySelector('#bookJ').onclick=()=>draw(false);dlg.append(el)
if(pool){el.innerHTML='<section><h2>天工寶匣</h2><img width="110" src="'+(result?.img||items[0].img)+'">'+(result?'<h3 style="color:'+colors[result.r]+'">'+msg+'</h3>':'<img width="110" src="'+items[49].img+'">')+'<p>普通 45%　稀有 30%　史詩 17%　傳說 6.5%　UR 1.5%</p>每級內 1.5% 為五階系列專武，悟空專屬靠通關取得。<p>傳說以上 '+d.l+'/20　UR '+d.u+'/50</p><button id="oneJ">抽一次 ・優先 1 普通券或 1 星幣</button><h3>'+(result?'':msg)+'</h3></section>';el.querySelector('button').onclick=()=>{msg=roll();draw(true)};return}
for(let a of '全部 專屬 通用 劍刀 槍械 法器 法寶 防具'.split(' ')){let b=document.createElement('button');b.textContent=a;b.disabled=a===filter;b.onclick=()=>{filter=a;draw(false)};el.append(b)}
let grid=document.createElement('div');grid.className='jgrid';el.append(grid)
for(let t of [...items].sort((a,b)=>b.r-a.r)){if(!['全部',t.owner?'專屬':'通用',t.cat].includes(filter))continue
let card=document.createElement('article'),owned=d.own.includes(t.i),on=d.eq[h]===t.i,lock=t.owner==='luffy',ok=owned?!on&&(!t.owner||t.owner===h):!lock&&d.f>=t.cost
if(on)card.classList.add('activeWeapon');card.style.color=colors[t.r];card.innerHTML='<img style="filter:'+(owned?'none':'brightness(.16)')+'" src="'+t.img+'"><b>'+t.n+'</b><small>'+labels[t.r]+(t.tier?'・'+t.tier+'階':'')+'｜'+t.cat+'｜'+t.who+'<br>攻擊 +'+t.bonus+'</small><button>'+(owned?on?'裝備中':ok?'已取得・裝備':'已取得・切換夥伴':lock?'通關 '+need(t)+' 場':'扭蛋／兌換 '+t.cost+' 碎片')+'</button>'
let b=card.querySelector('button');b.disabled=!ok;b.onclick=()=>{if(owned)d.eq[h]=t.i;else{d.f-=t.cost;d.own.push(t.i)}save();draw(false)};grid.append(card)}}

const NATIVE_MAP = { 0: 'whiterose', 1: 'blackrose', 2: 'blacksamurai', 8: 'gon' }
const SPIRIT_DIMS = {
 gon: [[242, 232], [348, 197]],
 whiterose: [[215, 310], [320, 221]],
 blackrose: [[275, 310], [320, 285]],
 blacksamurai: [[253, 310], [320, 255]]
}
function isNative(h, t) {
 return !!t && ((t.tier === 1 && t.owner === h) || NATIVE_MAP[t.i] === h)
}
function moveName(t, baseMove, isSuper) {
 if (!t) return baseMove?.name || ''
 const custom = {
  0: ['聖光斬', '聖光終焉斬'],
  1: ['棘鞭橫掃', '夜棘絕殺'],
  2: ['居合閃', '無明一閃'],
  3: ['定海神針', '齊天撼世棍'],
  4: ['筋斗騰雲', '萬里雲破'],
  5: ['金光護體', '齊天金霞'],
  6: ['佛門連射', '禪心火網'],
  7: ['梵光守護', '錦襴金鐘'],
  8: ['九齒突擊', '天河傾落'],
  9: ['降妖重擊', '流沙鎮岳'],
  10: ['龍珠靈光', '四海龍吟'],
  11: ['雷霆貫穿', '萬雷齊射'],
  12: ['巨浪穿刺', '海神狂濤'],
  40: ['寒月破陣', '寒月冰潮斬'],
  45: ['銀紋連射', '雙星銀彈雨'],
  22: ['冰晶箭', '極寒箭雨'], 34: ['穿風箭', '逐風連珠'],
  46: ['雙星齊射', '雙星彈雨'],
  47: ['雙槍交擊', '天罡交叉火網'],
  48: ['鎮魔連射', '金剛火網'],
  49: ['火神掃射', '火神終焉砲'],
  50: ['紫晶飛星', '紫晶星落'],
  54: ['紫龍斬', '紫龍天劍極'],
  55: ['赤金破陣', '赤金擎天棍'],
  59: ['凌霄橫掃', '凌霄破天棍']
 }
 const finishers={"13":"照妖破障","14":"金環伏魔","15":"六芒速射","16":"梵音震山","17":"三昧狂風","18":"月弧斷浪","19":"逆鱗護陣","20":"千晶裂空","21":"赤焰燎原","23":"千櫻吹雪","24":"星圖封印","25":"蓮華結界","26":"醉仙狂潮","27":"流沙壁壘","28":"影縫瞬殺","29":"金輪開山","30":"地火爆裂","31":"聖光裁決","32":"旋風棍陣","33":"鋼鋒連斬","35":"碎岩重劈","36":"清風回旋","37":"疾風連拳","38":"鋼拳震地","39":"堅壁反擊","41":"霜華拔刀","42":"雪崩斷流","43":"雙月迴旋","44":"冰輪碎星","51":"龍牙穿雲","52":"滄海分潮","53":"炎龍破空","56":"玄鐵鎮嶽","57":"游龍翻江","58":"天晶裂界"}
 if(isSuper&&finishers[t.i])return t.n+"・"+finishers[t.i]
 if (custom[t.i]) return t.n + '・' + custom[t.i][isSuper ? 1 : 0]
 if (t.cat === '槍械') return t.n + (isSuper ? '・暴雨彈幕' : '・連射')
 if (t.cat === '劍刀') return t.n + (isSuper ? '・極刃絕斬' : '・斬')
 if (t.cat === '法寶') return t.n + (isSuper ? '・法寶覺醒' : '・秘術')
 if (t.cat === '防具') return t.n + (isSuper ? '・神鎧鎮壓' : '・反震')
 return t.n + (isSuper ? '・奧義天崩' : '・破陣')
}
function weaponBounds(x, y, angleDeg, ix, iy, iw, ih) {
 const rad = angleDeg * Math.PI / 180
 const cos = Math.cos(rad), sin = Math.sin(rad)
 const pts = [[ix, iy], [ix + iw, iy], [ix, iy + ih], [ix + iw, iy + ih]].map(([px, py]) => [
  x + px * cos - py * sin,
  y + px * sin + py * cos
 ])
 return {
  minX: Math.min(...pts.map(p => p[0])),
  maxX: Math.max(...pts.map(p => p[0])),
  minY: Math.min(...pts.map(p => p[1])),
  maxY: Math.max(...pts.map(p => p[1]))
 }
}
const dressed = new Map()
const muzzlePoints=new Map();
function composite(h, t, attack, frame=attack?2:0) {
 const key = [h, t.i, frame].join('-')
 if (dressed.has(key)) return dressed.get(key)
 const [w, height, x, y, base] = window.JGrip[h][frame]
 const gun = t.cat === '槍械', heavy = [6, 48, 49].includes(t.i)
 const blade = t.cat === '劍刀' || /斧|棍|鏟|棒|杖|錘|三叉戟|釘耙|冰輪|雙月|雪魄/.test(t.n)
 const size = height * (t.i===49?.70:heavy?.61:gun?(t.i===47?.59:.48):blade?(attack?.54:.44):.36)
 const flip=t.i===48||t.i===49;
 const angle=(t.i===22||t.i===34)?38:gun?({6:30,11:42,15:24,46:31,47:31,48:0,49:4}[t.i]??30):blade?(attack?36:-26):0
 const anchor = ({22:[.58,.46],34:[.58,.46],6:[.34,.59],11:[.21,.79],46:[.18,.72],47:[.25,.72],48:[.32,.56],49:[.26,.57]})[t.i] || (gun?[.22,.73]:blade?[.19,.81]:[.42,.52])
 const ix=-size*anchor[0], iy=-size*anchor[1]
 const b = weaponBounds(x, y, angle, ix, iy, size, size)
 const leftPad = Math.max(0, Math.ceil(4 - b.minX))
 const topPad = Math.max(0, Math.ceil(6 - b.minY))
 const rightPad = Math.max(Math.round(height * (gun ? .64 : blade ? (attack ? .69 : .34) : .21)), Math.ceil(b.maxX + 6 - w))
 const bottomPad = Math.max(0, Math.ceil(b.maxY + 4 - height))
 const width = w + leftPad + rightPad
 const totalH = height + topPad + bottomPad
 const clipId = 'grip-' + key
 let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + totalH + '" viewBox="0 0 ' + width + ' ' + totalH + '">'
 svg += '<image x="' + leftPad + '" y="' + topPad + '" width="' + w + '" height="' + height + '" href="' + base + '"/>'
 svg += '<g transform="translate(' + (x + leftPad) + ' ' + (y + topPad) + ') rotate(' + angle + ')'+(flip?' translate('+(2*ix+size)+' 0) scale(-1 1)':'')+'"><image x="' + ix + '" y="' + iy + '" width="' + size + '" height="' + size + '" href="' + t.img + '"/></g>'
 if (blade || gun) svg += '<clipPath id="' + clipId + '"><ellipse cx="' + (x + leftPad - 4) + '" cy="' + (y + topPad) + '" rx="15" ry="15"/></clipPath><image x="' + leftPad + '" y="' + topPad + '" width="' + w + '" height="' + height + '" clip-path="url(#' + clipId + ')" href="' + base + '"/>'
 const url = 'data:image/svg+xml;base64,' + btoa(svg + '</svg>')
 if(gun||t.i===22||t.i===34){
  const tip=({22:[.6,.45],34:[.6,.45],49:[.9,.46],48:[.94,.43],6:[.96,.19],46:[.46,.25],47:[.96,.18],11:[.94,.06]})[t.i]||[.96,.1];
  const u=ix+size*tip[0],v=iy+size*tip[1],a=angle*Math.PI/180;
  muzzlePoints.set(url,[(x+leftPad+u*Math.cos(a)-v*Math.sin(a))/width,(y+topPad+u*Math.sin(a)+v*Math.cos(a))/totalH])
 }
 dressed.set(key, url)
 return url
}
function compositeSpirit(h, t, baseSrc, attack) {
 const dims = window.JDims[baseSrc] || SPIRIT_DIMS[h][attack ? 1 : 0]
 const [bw, bh] = dims
 const key = ['sp', h, t.i, attack ? 1 : 0, baseSrc].join('-')
 if (dressed.has(key)) return dressed.get(key)
 const col = colors[t.r] || '#ffd776'
 const wSize = Math.round(Math.min(112, Math.max(82, bh * (attack ? .42 : .34))))
 const cx = bw + Math.round(wSize * (attack ? .58 : .44))
 const cy = Math.round(bh * (attack ? .34 : .28))
 const rot = t.cat === '槍械' ? 0 : (attack ? 32 : -14)
 const rad = Math.round(wSize * .56)
 const boxPad = Math.ceil(wSize * .74)
 const width = cx + boxPad + 6
 const topPad = Math.max(0, Math.ceil(boxPad + 6 - cy))
 const height = bh + topPad
 const gCy = cy + topPad
 const halo = '<circle cx="' + cx + '" cy="' + gCy + '" r="' + rad + '" fill="' + col + '" fill-opacity="' + (attack ? '.28' : '.16') + '" stroke="' + col + '" stroke-width="' + (attack ? '3' : '2') + '" stroke-dasharray="' + (attack ? 'none' : '8 5') + '"/>'
 const wp = '<g transform="translate(' + cx + ' ' + gCy + ') rotate(' + rot + ')"><image x="' + (-wSize / 2) + '" y="' + (-wSize / 2) + '" width="' + wSize + '" height="' + wSize + '" href="' + t.img + '"/></g>'
 const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '"><image x="0" y="' + topPad + '" width="' + bw + '" height="' + bh + '" href="' + baseSrc + '"/>' + halo + wp + '</svg>'
 const url = 'data:image/svg+xml;base64,' + btoa(svg)
 dressed.set(key, url)
 return url
}
function dress(h, baseSrc, attack) {
 const t = equip(h)
 if (!t || isNative(h, t)) return baseSrc
 if (window.JGrip[h]) return composite(h, t, attack)
 return compositeSpirit(h, t, baseSrc, attack)
}
function wear(img, h) {
 const t = equip(h), actor = img.parentNode
 const hasGrip = !!window.JGrip[h]
 const native = isNative(h, t)
 const modern = !!(t && !native && hasGrip)
 const spirit = !!(t && !native && !hasGrip)
 actor.classList.toggle('j-armed', modern)
 actor.classList.toggle('j-spirit', spirit)
 actor.classList.toggle('j-range', !!t && (t.cat === '槍械' || t.i===22 || t.i===34 || (h === 'killua' && native)))
 let tag = document.getElementById('j-loadout')
 if (!tag) { tag = document.createElement('span'); tag.id = 'j-loadout'; document.querySelector('#battle-backdrop').append(tag) }
 tag.hidden = !t
 if (!t) { tag.textContent = ''; tag.title = ''; return }
 tag.textContent = '⚔ ' + t.n
 tag.title = t.n + '（' + labels[t.r] + '｜攻擊 +' + t.bonus + '）'
 const bonusTag = document.createElement('em')
 bonusTag.className = 'j-bonus'
 bonusTag.textContent = ' +' + t.bonus
 tag.append(bonusTag)
 if (modern) {
  const idle = composite(h, t, false), strike = composite(h, t, true)
  Object.assign(img.dataset, { idle, charge: composite(h,t,false,1), attack: strike, tier3: strike, tier4: strike, hurt: composite(h,t,false,3), ko: composite(h,t,false,3) })
  img.src = idle
 } else if (spirit) {
  const baseIdle = img.dataset.idle || img.src
  const baseAtk = img.dataset.attack || baseIdle
  const idle = compositeSpirit(h, t, baseIdle, false)
  const strike = compositeSpirit(h, t, baseAtk, true)
  const charge = compositeSpirit(h, t, img.dataset.charge || baseIdle, false)
  const hurt = compositeSpirit(h, t, img.dataset.hurt || baseIdle, false)
  Object.assign(img.dataset, { idle, charge, attack: strike, tier3: strike, tier4: strike, hurt })
  img.src = idle
 } else {
  const w = document.createElement('img'); w.src = t.img; w.alt = t.n; w.className = 'j-universal'; tag.prepend(w)
 }
}
function distance(hero, boss) {
 const a = hero.getBoundingClientRect(), b = boss.getBoundingClientRect()
 const centers = b.left + b.width * .5 - a.left - a.width * .5
 if (hero.classList.contains('j-range')) return Math.max(6, Math.min(16, centers * .06))
 const reach = hero.classList.contains('j-armed') ? 1 : ({ zoro: .93, luffy: .78, nami: .8 })[hero.dataset.cast] || .54
 return Math.max(6, Math.round(centers - a.height * reach - b.width * .27))
}
let volley=0;
function stopVolley(){
 volley++;
 document.querySelectorAll('#battle-backdrop .j-combat-fx').forEach(el=>el.remove())
}
// Read the current pose and the same camera transform used to render this frame.
function muzzle(){
 const stage=document.getElementById('battle-backdrop'),img=document.getElementById('actor-hero-img');
 if(!stage||!img)return null;
 const point=muzzlePoints.get(img.src);
 if(!point)return null;
 const R=stage.getBoundingClientRect(),p=img.getBoundingClientRect();
 return {x:(p.x+point[0]*p.width-R.x)*stage.offsetWidth/R.width-stage.clientLeft,
         y:(p.y+point[1]*p.height-R.y)*stage.offsetHeight/R.height-stage.clientTop}
}
function strike(h, c, isSuper) {
 stopVolley(); const turn=volley;
 const hero = document.getElementById('actor-hero'), stage = document.getElementById('battle-backdrop'), t = equip(h)
 if (!hero || !stage) return
 const gun = hero.classList.contains('j-range'), big = c >= 3 || !!isSuper
 const R = stage.getBoundingClientRect(), r = hero.getBoundingClientRect(), b = document.getElementById('actor-boss').getBoundingClientRect()
 function fx(src, x, y, style, frames, delay, time) {
  const e = document.createElement(src ? 'img' : 'div'); if (src) e.src = src
  e.className = 'j-combat-fx'
  e.style.cssText = 'position:absolute;pointer-events:none;z-index:9;left:' + x + 'px;top:' + y + 'px;' + style
  stage.append(e); const a = e.animate(frames, { delay, duration: time, fill: 'both' }); a.onfinish = () => e.remove();return e
 }
 const cx = r.left + r.width * .5 - R.left, base = r.bottom - R.top, bx = b.left + b.width * .42 - R.left
 const by = base - b.height * .47
 const col = t ? colors[t.r] : '#ffd776'
 if (gun) {
  const x = cx + Math.min(r.width * .67, r.height * .61), y = base - r.height * .56
  const thunder = t && t.i === 11
  const vulcan=t?.i===49, dual=t?.i===46||t?.i===47;
  const bow=t?.i===22||t?.i===34;const shots=bow?(isSuper?7:big?3:1):vulcan?(isSuper?22:big?14:10):dual?(isSuper?14:8):isSuper?12:big?9:5;
  const first=isSuper?264:155,span=isSuper?440:vulcan?296:220;
  const duration=isSuper?154:141,light=t?.i===22?'#57eaff':thunder?'#89edff':vulcan?'#ffb01c':'#ffcb5c';
  for(let i=0;i<shots;i++)setTimeout(()=>{
   if(turn!==volley||!stage.offsetWidth||!hero.classList.contains('j-range')||!['attack','tier3','tier4'].includes(hero.dataset.pose))return;
   const tip=muzzle()||{x,y}, k=i%6*Math.PI/3,off=vulcan?Math.sin(k)*5:dual?(i%2?5:-5):0;
   const startX=tip.x,startY=tip.y+off;
   const dx=bx-startX,dy=by-startY+((i*7)%11-5)*(isSuper?3:1.8);
   const tilt=Math.atan2(dy,dx)*180/Math.PI,dist=Math.hypot(dx,dy);
   const len=Math.min(dist*.52,thunder?47:vulcan?40:27);
   const trail=fx(null,startX,startY,'height:'+(vulcan?4:3)+'px;width:'+len+'px;transform-origin:left center;background:linear-gradient(90deg,transparent,'+light+' 32%,#fff 99%);border-radius:60%;box-shadow:2px 0 7px '+light,
    [{opacity:.15,transform:'rotate('+tilt+'deg) scaleX(.1)'},{opacity:1,offset:.12},{opacity:1,offset:.85},{opacity:0,transform:'rotate('+tilt+'deg) translateX('+(dist-len)+'px)'}],0,duration);
   trail.classList.add('volley174');if(bow){trail.style.height='10px';trail.style.clipPath='polygon(0 0,24% 36%,70% 36%,70% 0,100% 50%,70% 100%,70% 64%,24% 64%,0 100%,8% 50%)'}
   if(!bow&&(vulcan||i%2===0)){
    const s=(vulcan?36:23)+(i%3)*5;
    fx(null,startX-s*.22,startY-s/2,'width:'+s+'px;height:'+s+'px;transform-origin:22% 50%;background:radial-gradient(circle at 22% 50%,white 4%,#fff9bc 20%,'+light+' 45%,#f43b0b 72%);clip-path:polygon(0 49%,32% 34%,24% 0,52% 32%,88% 13%,67% 42%,100% 52%,67% 58%,92% 83%,46% 70%,26% 99%,30% 65%);',
    [{transform:'rotate('+tilt+'deg) scale(.35)'},{opacity:1,transform:'rotate('+tilt+'deg) scale(1)'},{opacity:0,transform:'rotate('+tilt+'deg) scale(.48)'}],0,68)
   }
   if(vulcan){
    fx(null,startX-7,startY-off-7,'width:14px;height:14px;box-sizing:border-box;border:3px dotted #fff3ac;box-shadow:0 0 9px 3px #ff7200;border-radius:50%', [{transform:'rotate(0)'},{opacity:0,transform:'rotate(105deg)'}],0,83)
   }
  },first+span*i/(shots-1));







  if (thunder) fx(null, bx - 6, by - 88, 'width:8px;height:140px;background:linear-gradient(#fff,#38bdf8,#fef08a);box-shadow:0 0 14px #38bdf8;clip-path:polygon(40% 0,100% 0,58% 45%,96% 45%,20% 100%,45% 55%,0 55%)', [{ opacity: 0, transform: 'scaleY(.2)' }, { opacity: 1, transform: 'scaleY(1)' }, { opacity: 0, transform: 'scaleY(1.05)' }], 210, 260)
 }
 if (h === 'luffy' && (t?.i === 4 || big)) {
  const dx = distance(hero, document.getElementById('actor-boss'))
  fx(I[4], cx - 40, base - 48, 'width:78px;object-fit:contain;z-index:4', [{ opacity: 0 }, { opacity: .88, transform: 'translateX(' + dx + 'px)' }, { opacity: 0, transform: 'translateX(' + (dx + 12) + 'px)' }], 0, 650)
  if (big) fx(H[2], cx - 40, base - r.height * .72, 'height:' + r.height * .72 + 'px;transform-origin:bottom;filter:drop-shadow(0 0 8px gold);z-index:4', [{ opacity: 0 }, { opacity: .53, transform: 'translateX(' + dx * .45 + 'px) scale(1.45)' }, { opacity: 0, transform: 'translateX(' + dx + 'px) scale(1.55)' }], 0, 620)
 }
 if (t) {
  // Hold the correct effect through the impact, including on slower frames.
  if(isSuper){
   const bow=t.i===22||t.i===34
   const frost=[22,40,41,42,43,44].includes(t.i)
   const tone=frost?'#74edff':[21,30,53,55].includes(t.i)?'#ff7533':t.i===23?'#ffa6df':col
   if(bow){
    for(let i=0;i<7;i++){
     const xx=bx+(i-3)*14, yy=by-6+Math.abs(i-3)*5
     const dx=t.i===22?38:112,dy=t.i===22?112:28+(i%3)*12
     const tilt=Math.atan2(dy,dx)*180/Math.PI
     const tip=fx(null,xx-50,yy,'width:54px;height:12px;background:linear-gradient(90deg,'+tone+',white 60%,'+tone+');clip-path:polygon(0 0,19% 40%,71% 40%,68% 0,100% 50%,68% 100%,71% 60%,19% 60%,0 100%,6% 50%);transform-origin:right center;',
      [{opacity:0,transform:'translate('+-dx+'px,'+-dy+'px) rotate('+tilt+'deg)'},{opacity:1,offset:.18},{opacity:1,offset:.8},{opacity:0,transform:'rotate('+tilt+'deg)'}],310+i*52,310)
     tip.classList.add('arrows175')
    }
   }else if(!gun){
    const guard=t.cat==='防具',charm=t.cat==='法寶',slash=t.cat==='劍刀';
    for(let i=0;i<3;i++){
     const s=guard?64+i*19:48+i*18, px=(guard&&i===0?cx:bx),py=guard&&i===0?base-r.height*.53:by
     const rot=(i*55+t.i*9)%180-90
     const style='width:'+s+'px;height:'+s+'px;box-sizing:border-box;border:3px solid '+tone+';box-shadow:0 0 9px '+tone+', inset 0 0 7px '+tone+';'+(guard?'border-radius:22%;':charm?'border-radius:50%;border-style:dotted;':slash?'border-radius:100% 0;border-width:0 0 5px 4px;':'border-radius:50%;border-right-color:white;border-left-color:white;')
     const wave=fx(null,px-s/2,py-s/2,style,[{opacity:0,transform:'rotate('+rot+'deg) scale(.25)'},{opacity:.94,offset:.25},{opacity:.75,offset:.62},{opacity:0,transform:'rotate('+(rot+(slash?140:58))+'deg) scale('+(slash?'1.85,.55':'1.65')+')'}],235+i*112,450)
     wave.classList.add('crest175')
    }
   }
  }
  if (t.cat === '法寶' || (!window.JGrip[h] && !isNative(h, t) && !gun)) {
   fx(t.img, cx, base - r.height * .58, 'width:44px;height:44px;object-fit:contain;filter:drop-shadow(0 0 8px ' + col + ')', [{ opacity: 0, transform: 'scale(.7) rotate(-25deg)' }, { opacity: 1, offset: .2, transform: 'scale(1.1) rotate(90deg)' }, { opacity: 0, transform: 'translate(' + (bx - cx) + 'px,' + (by - (base - r.height * .58)) + 'px) scale(1.3) rotate(360deg)' }], 110, 360)
  } else if (t.cat === '劍刀') {
   fx(null, bx - 44, by - 44, 'width:92px;height:92px;border:5px solid transparent;border-top-color:' + col + ';border-right-color:#fff;border-radius:50%;filter:drop-shadow(0 0 8px ' + col + ')', [{ opacity: 0, transform: 'rotate(-80deg) scale(.6)' }, { opacity: 1, transform: 'rotate(20deg) scale(1.15)' }, { opacity: 0, transform: 'rotate(115deg) scale(1.55)' }], 210, 260)
  } else if (t.cat === '防具') {
   fx(null, cx - 38, base - r.height * .66, 'width:76px;height:76px;border:4px solid ' + col + ';border-radius:50%;box-shadow:0 0 14px ' + col, [{ opacity: .9, transform: 'scale(.6)' }, { opacity: .6, transform: 'scale(1.4)' }, { opacity: 0, transform: 'scale(1.75)' }], 80, 320)
  }
  fx(null, bx - 10, by - 10, 'width:' + (isSuper ? 30 : 20) + 'px;height:' + (isSuper ? 30 : 20) + 'px;border:3px solid ' + col + ';border-radius:50%;box-shadow:0 0 ' + (isSuper ? 14 : 7) + 'px #fff', [{ opacity: 0 }, { opacity: 1 }, { opacity: 0, transform: 'scale(' + (isSuper ? 4.2 : 3) + ')' }], 225, 250)
 }
}


const order=['zoro','killua','luffy','nami']
function syncEnemy(b,t){
 if(!b.waveVersion||b.wave==null)return
 const n=Object.keys(frames).indexOf(t.id);if(n<0)return
 b.originalName=boss[n]
 b.bossDisplayName=b.wave===2?boss[n]:rows[n][b.wave*3+1]
 b.customBossMove=b.wave===2?skills[n]:rows[n][b.wave*3+3]
}
return {muzzle,stopVolley,items,order,distance,syncEnemy,init,rows,frames,fury,crew,evo,open,equip,wear,dress,strike,moveName,isNative,bind:(a,b,c)=>{get=a;save=b;hub=c}}
})()
