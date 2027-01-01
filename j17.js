window.J=(()=>{
const [B,H,M,I,S,[bg]]=JA,ids=['luffy','zoro','gon','nami','killua'],names='孫悟空 沙悟淨 豬八戒 小白龍 唐三藏'.split(' '),boss='牛魔王 紅孩兒 蜘蛛精 金翅大鵬 黃眉大王 如來考驗'.split(' '),place='火焰山 枯松澗 盤絲洞 獅駝嶺 小雷音寺 靈山'.split(' '),mobs='焰狼 鐵甲犀 三昧火童 赤焰車蛇 絲蛛 百眼蜈蚣 玄鴉 青牙神象 黃鼬 雷鼓力士 蓮花使者 護法金剛'.split(' '),skills='撼山斧 三昧真火 天羅蛛網 金羽破空 紫金鐃 佛光普照'.split(' '),taunts='老牛一斧，山也得讓路！ 我的火，連雲也能燒！ 每走一步，蛛絲便緊一分。 誰能快過我這雙金翅？ 聽見金鐃聲了嗎？ 何為取經的終點？'.split(' '),moves=['金箍橫掃 筋斗雲 大鬧天宮 法天象地','流沙斬 月牙迴旋 九曲奔流 流沙破界','天蓬擊 釘耙突進 九齒碎岩 天河傾落','龍珠閃 白龍飛渡 碧波劍 雲海龍吟','破魔速射 雙槍連射 經文彈幕 六管掃射'].map(s=>s.split(' ')),frames={},fury={},crew=[],rows=[]
function init(d){
ids.forEach((id,i)=>{let h=d.heroes[id],[idle,charge,attack,hurt]=H.slice(i*4),title='齊天大聖 捲簾大將 天蓬元帥 西海龍子 金蟬長老'.split(' ')[i];Object.assign(h,{name:names[i],title,desc:moves[i].join(' → '),styleTag:moves[i][3],avatar:idle,idle,charge,attack,hurt,ko:hurt,tier3:charge,tier4:attack});h.moves.forEach((m,k)=>Object.assign(m,{name:moves[i][Math.min(k,3)],badge:k>=2?moves[i][Math.min(k,3)]:m.badge}))})
d.towns.slice(0,6).forEach((t,i)=>{let k=t.id,[idle,attack,hurt]=B.slice(i*3),name=boss[i],s=skills[i],title=place[i];frames[k]={idle,attack,hurt};fury[k]=[idle,idle,attack,hurt];Object.assign(d.bossMeta[k],{idle,attack,hurt,ko:hurt,avatar:idle,name,title,features:s,moveName:s,cleanBg:bg});Object.assign(t,{townName:title,bossName:name,desc:taunts[i]+'　破解「'+s+'」，闖過'+title+'！',bg,avatar:idle,victoryLine:title+'試煉通過！',defeatLine:'訂正錯題，再戰'+name+'！'})
let [a,b]=M.slice(i*2);crew.push(a,a,b,b);rows.push([title,mobs[i*2],'','突襲',mobs[i*2+1],title+'由我鎮守！','破陣',taunts[i],'我來闖關，請賜教！','且接這招，'+s+'！','我已看出其中的規律！','再試一次，這回可要看仔細！','這一關，你過了。'])})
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
function equip(h){return items[data().eq[h]]}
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

const dressed = new Map()
function composite(h,t,attack){
 const key=[h,t.i,attack].join('-')
 if(dressed.has(key))return dressed.get(key)
 const [w,height,x,y,base]=window.JGrip[h][attack?1:0]
 const gun=t.cat==='槍械',heavy=[6,48,49].includes(t.i)
 const blade=t.cat==='劍刀'||/斧|棍|鏟|棒|杖|錘|三叉戟|釘耙|冰輪|雙月|雪魄/.test(t.n)
 const size=height*(heavy?.61:gun?.45:blade?(attack?.54:.44):.36)
 const angle=gun?(heavy?0:30):blade?(attack?36:-26):0
 const anchor=heavy?[.31,.58]:gun?[.22,.73]:blade?[.19,.81]:[.42,.52]
 const extra=gun?.64:blade?(attack?.69:.34):.21
 const ext=Math.round(height*extra),width=w+ext
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'
 svg+='<image width="'+w+'" height="'+height+'" href="'+base+'"/>'
 svg+='<g transform="translate('+x+' '+y+') rotate('+angle+')"><image x="'+(-size*anchor[0])+'" y="'+(-size*anchor[1])+'" width="'+size+'" height="'+size+'" href="'+t.img+'"/></g>'
 if(blade||gun)svg+='<clipPath id="grip"><ellipse cx="'+(x-4)+'" cy="'+y+'" rx="15" ry="15"/></clipPath><image width="'+w+'" height="'+height+'" clip-path="url(#grip)" href="'+base+'"/>'
 const url='data:image/svg+xml;base64,'+btoa(svg+'</svg>')
 dressed.set(key,url);return url
}
function wear(img,h){
 const t=equip(h),modern=t&&t.tier!==1&&window.JGrip[h],actor=img.parentNode
 actor.classList.toggle('j-armed',!!modern)
 actor.classList.toggle('j-range',t?.cat==='槍械'||(h==='killua'&&!modern))
 let tag=document.getElementById('j-loadout')
 if(!tag){tag=document.createElement('span');tag.id='j-loadout';document.querySelector('#battle-backdrop').append(tag)}
 tag.hidden=!t
 if(!t)return
 tag.textContent='⚔ '+t.n
 if(modern){
  const idle=composite(h,t,false),strike=composite(h,t,true)
  Object.assign(img.dataset,{idle,charge:idle,attack:strike,tier3:strike,tier4:strike,hurt:idle,ko:idle})
  img.src=idle
 }else if(t.tier!==1){
  const w=document.createElement('img');w.src=t.img;w.alt=t.n;w.className='j-universal';tag.prepend(w)
 }
}
function distance(hero,boss){
 const a=hero.getBoundingClientRect(),b=boss.getBoundingClientRect()
 const centers=b.left+b.width*.5-a.left-a.width*.5
 if(hero.classList.contains('j-range'))return Math.max(6,Math.min(16,centers*.06))
 const reach=hero.classList.contains('j-armed')?1:({zoro:.93,luffy:.78,nami:.8})[hero.dataset.cast]||.54
 return Math.max(6,Math.round(centers-a.height*reach-b.width*.27))
}
function strike(h,c){
 const hero=document.getElementById('actor-hero'),stage=document.getElementById('battle-backdrop'),t=equip(h)
 const gun=hero.classList.contains('j-range'),big=c>=3
 const R=stage.getBoundingClientRect(),r=hero.getBoundingClientRect(),b=document.getElementById('actor-boss').getBoundingClientRect()
 function fx(src,x,y,style,frames,delay,time){
  const e=document.createElement(src?'img':'div');if(src)e.src=src
  e.className='j-combat-fx'
  e.style.cssText='position:absolute;pointer-events:none;z-index:9;left:'+x+'px;top:'+y+'px;'+style
  stage.append(e);const a=e.animate(frames,{delay,duration:time,fill:'both'});a.onfinish=()=>e.remove()
 }
 const cx=r.left+r.width*.5-R.left,base=r.bottom-R.top,bx=b.left+b.width*.42-R.left
 if(gun){
  const x=cx+Math.min(r.width*.67,r.height*.61),y=base-r.height*.56
  for(let i=0;i<(big?9:5);i++){
   fx(null,x,y,'width:24px;height:3px;background:#fff5b7;border-radius:90%;box-shadow:0 0 5px 2px #ff8400',
    [{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.8},{opacity:0,transform:'translate('+(bx-x-16)+'px,'+((i%3-1)*12)+'px)'}],183+i*45,156)
  }
 }
 if(h==='luffy'){
  const dx=distance(hero,document.getElementById('actor-boss'))
  fx(I[4],cx-40,base-48,'width:78px;object-fit:contain;z-index:4',[{opacity:0},{opacity:.88,transform:'translateX('+dx+'px)'},{opacity:0,transform:'translateX('+(dx+12)+'px)'}],0,650)
  if(big)fx(H[2],cx-40,base-r.height*.72,'height:'+r.height*.72+'px;transform-origin:bottom;filter:drop-shadow(0 0 8px gold);z-index:4',[{opacity:0},{opacity:.53,transform:'translateX('+dx*.45+'px) scale(1.45)'},{opacity:0,transform:'translateX('+dx+'px) scale(1.55)'}],0,620)
 }
 if(t&&t.tier!==1&&!gun)fx(null,bx,base-b.height*.47,'width:20px;height:20px;border:3px solid '+colors[t.r]+';border-radius:50%;box-shadow:0 0 7px #fff',[{opacity:0},{opacity:1},{opacity:0,transform:'scale(3)'}],225,240)
}


const order=['zoro','killua','luffy','nami']
function syncEnemy(b,t){
 if(!b.waveVersion||b.wave==null)return
 const n=Object.keys(frames).indexOf(t.id);if(n<0)return
 b.originalName=boss[n]
 b.bossDisplayName=b.wave===2?boss[n]:rows[n][b.wave*3+1]
 b.customBossMove=b.wave===2?skills[n]:rows[n][b.wave*3+3]
}
return {order,distance,syncEnemy,init,rows,frames,fury,crew,evo,open,equip,wear,strike,bind:(a,b,c)=>{get=a;save=b;hub=c}}
})()
