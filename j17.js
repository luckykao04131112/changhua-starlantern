window.J=(()=>{
const [B,H,M,I,S,[bg]]=JA,ids=['luffy','zoro','gon','nami','killua'],names='孫悟空 沙悟淨 豬八戒 小白龍 唐三藏'.split(' '),boss='牛魔王 紅孩兒 蜘蛛精 金翅大鵬 黃眉大王 如來考驗'.split(' '),place='火焰山 枯松澗 盤絲洞 獅駝嶺 小雷音寺 靈山'.split(' '),mobs='焰狼 鐵甲犀 三昧火童 赤焰車蛇 絲蛛 百眼蜈蚣 玄鴉 青牙神象 黃鼬 雷鼓力士 蓮花使者 護法金剛'.split(' '),skills='撼山斧 三昧真火 天羅蛛網 金羽破空 紫金鐃 佛光普照'.split(' '),taunts='老牛一斧，山也得讓路！ 我的火，連雲也能燒！ 每走一步，蛛絲便緊一分。 誰能快過我這雙金翅？ 聽見金鐃聲了嗎？ 何為取經的終點？'.split(' '),moves=['金箍橫掃 筋斗雲 大鬧天宮 法天象地','流沙斬 月牙迴旋 九曲奔流 流沙破界','天蓬擊 釘耙突進 九齒碎岩 天河傾落','龍珠閃 白龍飛渡 碧波劍 雲海龍吟','破魔速射 雙槍連射 經文彈幕 六管掃射'].map(s=>s.split(' ')),frames={},fury={},crew=[],rows=[]
function init(d){
ids.forEach((id,i)=>{let h=d.heroes[id],[idle,charge,attack,hurt]=H.slice(i*4),title='齊天大聖 捲簾大將 天蓬元帥 西海龍子 金蟬長老'.split(' ')[i];Object.assign(h,{name:names[i],title,desc:moves[i].join(' → '),styleTag:moves[i][3],avatar:idle,idle,charge,attack,hurt,ko:hurt,tier3:charge,tier4:attack});h.moves.forEach((m,k)=>m.name=moves[i][Math.min(k,3)])})
d.towns.slice(0,6).forEach((t,i)=>{let k=t.id,[idle,attack,hurt]=B.slice(i*3),name=boss[i],s=skills[i],title=place[i];frames[k]={idle,attack,hurt};fury[k]=[idle,idle,attack,hurt];Object.assign(d.bossMeta[k],{idle,attack,hurt,ko:hurt,avatar:idle,name,title,features:s,moveName:s,cleanBg:bg});Object.assign(t,{townName:title,bossName:name,desc:taunts[i]+'　破解「'+s+'」，闖過'+title+'！',bg,avatar:idle,victoryLine:title+'試煉通過！',defeatLine:'訂正錯題，再戰'+name+'！'})
let [a,b]=M.slice(i*2);crew.push(a,a,b,b);rows.push([title,mobs[i*2],'','突襲',mobs[i*2+1],title+'由我鎮守！','破陣',taunts[i],'我來闖關，請賜教！','且接這招，'+s+'！','我已看出其中的規律！','再試一次，這回可要看仔細！','這一關，你過了。'])})
document.documentElement.style.setProperty('--palace','url('+bg+')')
}
function evo(list){ids.forEach((id,i)=>{EVO_FRAMES[id]=list[id].map((m,k)=>{m[0]=moves[i][k%4]+(k>3?'・極':'');return [H[4*i],H[4*i+2]]})})}
const labels='普通 稀有 史詩 傳說 UR'.split(' '),colors=['#c8d6e5','#67dfff','#d0a2ff','#ffd776','#ff949d'],items='白玫瑰聖劍 黑玫瑰荊棘鞭 黑武士居合刀 如意金箍棒 筋斗雲 齊天袈裟 唐三藏機關槍 錦襴袈裟 九齒釘耙 降妖寶杖 龍珠 雷電槍 海神三叉戟 火眼金睛鏡 緊箍咒 左輪手槍 經文法杖 芭蕉扇 月牙鏟 龍鱗甲 水晶劍 火焰劍 冰霜弓 櫻花刀 魔法書 佛珠 酒葫蘆 流沙甲 暗影匕首 黃金斧 熔岩錘 聖光十字架 木棍 鐵劍 竹弓 石斧 布扇 皮拳套 鐵拳套 木盾 寒月鏟 霜刃 雪魄 雙月 流沙冰輪 銀紋左輪 雙星左輪 雙持來福槍 鎮魔機槍 M61火神式機砲 紫晶杖 龍牙劍 破浪劍 龍焰刃 紫龍天劍 赤金棒 玄鐵棒 龍紋棒 天晶棒 凌霄神棒'.split(' ').map((n,i)=>{
let tier=i<40?0:(i%5)+1,r=tier?tier-1:i<4?4:i<13?3:i<25?2:i<32?1:0,h=tier?[1,4,3,0][Math.floor((i-40)/5)]:[5,6,7,0,0,0,4,4,2,1,3,,,0,0,4,4,,1,3][i],owner=[...ids,'whiterose','blackrose','blacksamurai'][h],cat=/槍|機砲|左輪/.test(n)?'槍械':/甲|袈裟|盾|拳套/.test(n)?'防具':/劍|刀|匕首|刃/.test(n)?'劍刀':/扇|珠|鏡|雲|咒|葫蘆|書/.test(n)?'法寶':'法器'
return {i,n,r,tier,owner,who:[...names,'白玫瑰','黑玫瑰','黑武士'][h]||'通用',cat,img:[...I,...S][i],cost:[5,12,25,55,120][r],bonus:r>=3?2:1}})
let get,save,hub,filter='全部',msg='',dlg
function data(){let s=get(),d=s.j17??={own:[40,45,50,55],eq:{zoro:40,killua:45,nami:50,luffy:55},u:0,l:0,f:0}
items.filter(t=>t.owner==='luffy'&&!d.own.includes(t.i)&&s.history?.filter(b=>b.stars>0).length>=need(t)).forEach(t=>d.own.push(t.i));return d}
function need(t){return t.tier?(t.tier-1)*3:[0,3,6,12,18][t.r]}
function equip(h){return items[data().eq[h]]}
function roll(){let s=get(),d=data();if(s.gachaTickets>0)s.gachaTickets--;else if(s.walletStars>=1)s.walletStars--;else return '普通券或星幣不足'
let x=Math.random(),r=++d.u>=50||x<.015?4:d.l>=19||x<.08?3:x<.25?2:x<.55?1:0;d.l=r>=3?0:d.l+1;if(r===4)d.u=0
let a=items.filter(t=>t.r===r&&t.owner!=='luffy'),rare=Math.random()<.015,p=a.filter(t=>!!t.tier===rare);let t=p[Math.floor(Math.random()*p.length)],dup=d.own.includes(t.i);if(dup)d.f+=r+1;else d.own.push(t.i);save();return labels[r]+' '+t.n+(dup?' ・碎片 +'+(r+1):' ・新取得')}
function open(pool){dlg=document.querySelector('#forge');filter='全部';msg='';draw(pool);dlg.showModal()}
function draw(pool){let s=get(),d=data(),h=s.selectedHero||'luffy',el=document.createElement('div')
dlg.innerHTML='<header><button style="float:right" id="exitJ">關閉 ×</button><strong>嘟讀會考　神兵閣</strong><p>🎟 '+(s.gachaTickets||0)+'　⭐ '+s.walletStars+'　碎片 '+d.f+'　出戰 '+(names[ids.indexOf(h)]||GAME_DATA.heroes[h]?.name)+'</p><button id="pullJ">武器扭蛋</button><button id="bookJ">圖鑑・裝備 '+d.own.length+'/60</button></header>'
dlg.querySelector('#exitJ').onclick=()=>dlg.close();dlg.onclose=()=>{save();hub()};dlg.querySelector('#pullJ').onclick=()=>draw(true);dlg.querySelector('#bookJ').onclick=()=>draw(false);dlg.append(el)
if(pool){el.innerHTML='<section><h2>天工寶匣</h2><img width="110" src="'+items[0].img+'"><img width="110" src="'+items[49].img+'"><p>普通 45%　稀有 30%　史詩 17%　傳說 6.5%　UR 1.5%</p>每級內 1.5% 為五階系列專武，悟空專屬靠通關取得。<p>傳說以上 '+d.l+'/20　UR '+d.u+'/50</p><button id="oneJ">抽一次 ・優先 1 普通券或 1 星幣</button><h3>'+msg+'</h3></section>';el.querySelector('button').onclick=()=>{msg=roll();draw(true)};return}
for(let a of '全部 專屬 通用 劍刀 槍械 法器 法寶 防具'.split(' ')){let b=document.createElement('button');b.textContent=a;b.disabled=a===filter;b.onclick=()=>{filter=a;draw(false)};el.append(b)}
let grid=document.createElement('div');grid.className='jgrid';el.append(grid)
for(let t of [...items].sort((a,b)=>b.r-a.r)){if(!['全部',t.owner?'專屬':'通用',t.cat].includes(filter))continue
let card=document.createElement('article'),owned=d.own.includes(t.i),on=d.eq[h]===t.i,lock=t.owner==='luffy',ok=owned?!on&&(!t.owner||t.owner===h):!lock&&d.f>=t.cost
card.style.color=colors[t.r];card.innerHTML='<img style="filter:'+(owned?'none':'brightness(.16)')+'" src="'+t.img+'"><b>'+t.n+'</b><small>'+labels[t.r]+(t.tier?'・'+t.tier+'階':'')+'｜'+t.cat+'｜'+t.who+'<br>攻擊 +'+t.bonus+'</small><button>'+(owned?on?'裝備中':ok?'已取得・裝備':'已取得・切換夥伴':lock?'通關 '+need(t)+' 場':'扭蛋／兌換 '+t.cost+' 碎片')+'</button>'
let b=card.querySelector('button');b.disabled=!ok;b.onclick=()=>{if(owned)d.eq[h]=t.i;else{d.f-=t.cost;d.own.push(t.i)}save();draw(false)};grid.append(card)}}

function wear(img,h){let t=equip(h),w=document.getElementById('jhand');if(!w){w=document.createElement('img');w.id='jhand';img.parentNode.append(w)}w.hidden=!t||t.tier===1;if(!w.hidden){w.src=t.img;w.title=t.n;w.style.cssText='position:absolute;right:1%;bottom:20%;width:38%;height:42%;object-fit:contain;z-index:5;pointer-events:none;filter:drop-shadow(0 1px 3px #321)'}}
function strike(h,c){
let r=document.querySelector('#actor-hero-img').getBoundingClientRect(),b=document.querySelector('#actor-boss-img')?.getBoundingClientRect(),x=r.left+r.width*.55,y=r.top+r.height*.5,dx=(b?.left||innerWidth*.73)-x,t=equip(h),gun=h==='killua'||t?.cat==='槍械',big=c>=3
function fx(src,style,keyframes,delay,duration){let e=document.createElement(src?'img':'div');if(src)e.src=src;e.style.cssText='position:fixed;pointer-events:none;z-index:5000;left:'+x+'px;top:'+y+'px;'+style;document.body.append(e);e.animate(keyframes,{delay,duration,fill:'both'}).onfinish=()=>e.remove()}
if(h==='luffy'){fx(I[4],'width:90px;margin:-5px 0 0 -50px',[{opacity:0},{opacity:1,transform:'translateY(15px)'},{opacity:0,transform:'translateX(65px)'}],0,720);if(big)fx(H[2],'width:'+r.width+'px;transform-origin:bottom; margin:-'+r.height*.6+'px 0 0 -45px;filter:drop-shadow(0 0 9px gold)',[{opacity:0},{opacity:.85,transform:'scale(1.7)'},{opacity:0,transform:'translateX('+dx+'px) scale(2)'}],0,760)}
if(gun)for(let i=0;i<(big?10:6);i++)fx(null,'width:42px;height:4px;background:#fff;border-radius:100%;box-shadow:0 0 6px 3px orange',[{opacity:0},{opacity:1},{opacity:0,transform:'translate('+dx+'px,'+(i%3-1)*22+'px)'}],120+i*50,215)
if(t&&t.tier!==1)fx(t.img,'width:'+Math.min(112,r.width*.85)+'px;margin:-40px 0 0 -30px;filter:drop-shadow(0 0 5px '+colors[t?.r||0]+')',[{opacity:0,transform:'rotate(-90deg)'},{opacity:1,transform:'rotate(35deg)'},{opacity:1,transform:'translateX('+(gun?12:dx)+'px) rotate('+(gun?30:90+c*12)+'deg)'},{opacity:0}],60,720)}
const order=['zoro','killua','luffy','nami']
function party(d,selected){
 const track=document.querySelector('#cast-track')
 if(!track.children.length)for(const id of order){
  const h=d.heroes[id],btn=document.createElement('button'),img=new Image(),label=document.createElement('span')
  img.src=h.idle;img.alt='';label.textContent=h.name;btn.type='button';btn.dataset.member=id
  btn.append(img,label);track.append(btn)
  btn.onclick=()=>{
    document.querySelector('#btn-open-heroes').click()
    let card=document.querySelector('[data-cast="'+id+'"].hero-modal-card')
    if(card){card.scrollIntoView({block:'center'});card.querySelector('button')?.focus({preventScroll:true})}
  }
 }
 for(const b of track.children){
  const active=b.dataset.member===selected
  b.setAttribute('aria-current',String(active))
  b.setAttribute('aria-label',d.heroes[b.dataset.member].name+(active?'，目前出戰':'')+'，查看角色')
 }
}
return {order,party,init,rows,frames,fury,crew,evo,open,equip,wear,strike,bind:(a,b,c)=>{get=a;save=b;hub=c}}
})()
