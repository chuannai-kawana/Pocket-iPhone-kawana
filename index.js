// Pocket phone 4.0
(()=>{
const demo=false,ctx=()=>window.SillyTavern?.getContext?.(), names='微信 备忘录 浏览器 购物车 相册 日历 日记 音乐 最近删除'.split(' ')
const paths=['M20 25Q3 20 8 10Q14 1 25 9L28 14M9 19L7 25L13 22 M19 20a9 7 0 1 0 16 5l2 6-6-3a9 7 0 0 1-12-8Z','M9 6H31V34H9Z M9 14H31M14 20H26M14 26H22','M36 20a16 16 0 1 1-32 0a16 16 0 1 1 32 0M27 12L23 23L13 28L17 17Z','M4 7H9L14 26H30L35 12H11M17 32h.2M28 32h.2','M5 7H35V33H5Z M5 28L15 17L25 27L30 22L35 27M26 14h.1','M6 9H34V34H6ZM13 5V13M27 5V13M6 17H34M14 24H19M25 24H26','M8 6H30V34H8ZM14 6V34M23 18V15a3 3 0 0 1 6 0V18M20 18H32V27H20Z','M15 29V11L32 7V25M15 29a5 4 0 1 1-10 0a5 4 0 1 1 10 0M32 25a5 4 0 1 1-10 0a5 4 0 1 1 10 0','M6 11H34M10 11L12 34H28L30 11M15 11V6H25V11M17 17V28M23 17V28']
const colors='50bc90 ecae48 539bea f38c68 b090dc 6391c0 c98eaa e76d88 8796af'.split(' ')
const icon=i=>`<i style="background:linear-gradient(150deg,#${colors[i]}ba,#${colors[i]})"><svg viewBox="0 0 40 40"><path d="${paths[i]}" fill="none" stroke="white" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg></i>`
const sample=[]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const btn=(a,t,c='')=>`<button class="${c}" data-a="${a}">${t}</button>`
const sky=`<svg class="sky" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="d" x2="0" y2="1"><stop stop-color="#152751"/><stop offset=".56" stop-color="#697bb0"/><stop offset=".76" stop-color="#ffc0ab"/><stop offset="1" stop-color="#697299"/></linearGradient></defs><rect width="400" height="800" fill="url(#d)"/>${Array.from({length:110},(_,i)=>`<circle cx="${(i*173)%401}" cy="${i*i*71%543}" r="${i%5*.32+.35}" fill="white" opacity=".7"/>`).join('')}<path fill="#fff2cb" d="M308 300a48 48 0 1 0 48 73A53 53 0 0 1 308 300"/><path fill="#777ca6" d="M0 575L72 532L190 630L305 550L400 604V800H0"/><path fill="#48567f" d="M0 620L130 570L320 680L400 605V800H0"/><path fill="#243760" d="M0 660Q135 730 400 643V800H0"/>${Array.from({length:30},(_,i)=>`<path transform="translate(${i*14} ${680+32*Math.sin(i/7)}) scale(${.5+i*37%13/10})" fill="#243760" d="M0 -65L-14 -29H-8L-20 4H20L8 -29H14Z"/>`).join('')}<path fill="#142449" d="M0 702Q200 651 400 733V800H0"/><path fill="#25365a" d="M85 690V638L120 610L155 638V690Z"/><path stroke="white" stroke-width="5" fill="none" d="M77 641L120 606L163 641"/><path fill="#ffd69a" d="M99 649h13v17H99zm29 0h13v17h-13z"/></svg>`
const css=`
.options{display:grid;grid-template-columns:1fr 1fr;gap:4px}
main label{display:flex;align-items:center;min-height:41px;gap:8px}
main input[type=checkbox]{width:20px;height:20px;accent-color:#3079e9;margin:0}
main input:not([type=checkbox]),main select{font:16px system-ui;background:#edf2fa;color:#20324a;padding:11px;border-radius:12px;border:0;width:100%;margin:5px 0}
main .config{white-space:normal;font-size:14px}main .config small{white-space:normal;line-height:1.55}
main .config button{color:#1962bc;padding:7px}
main .config [hidden]{display:none}

:host{all:initial;position:fixed;inset:0;z-index:2147483646;background:#101932aa;display:grid;place-items:center;font:15px system-ui,sans-serif;color:white;backdrop-filter:blur(6px)}
*{box-sizing:border-box}main{position:relative;isolation:isolate;width:min(390px,97vw);height:min(808px,97dvh);border:5px solid #121b32;border-radius:39px;overflow:hidden;background:#f2f5fa;box-shadow:0 22px 80px #0e173655;display:flex;flex-direction:column}
.sky{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
button,input{font:inherit;color:inherit;border:0;border-radius:16px;padding:11px;background:transparent;cursor:pointer;touch-action:manipulation}button:active{transform:scale(.96)}header,nav,footer{display:flex;align-items:center;justify-content:space-between;padding:0 18px;flex:none}header{font:bold 13px system-ui;height:42px}header button{font-size:21px}section{overflow:auto;flex:1;padding:12px 17px;overscroll-behavior:contain}center{padding-top:5vh}strong{font:300 clamp(60px,10vh,87px) system-ui;letter-spacing:-4px;display:block}small{opacity:.8;font-size:12px}footer button{flex:1;font-size:13px}footer{background:#ffffff24;backdrop-filter:blur(14px);border-radius:23px;margin:10px 14px 16px;padding:4px}
.glass,.card{background:#ffffff25;backdrop-filter:blur(18px);border:1px solid #ffffff29;border-radius:22px;display:block;text-align:left;padding:17px;width:100%;margin:10px 0;overflow-wrap:anywhere}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:20px}.grid button{font-size:13px;text-shadow:0 1px 4px #152146}i{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 6px;border-radius:17px;box-shadow:inset 0 1px 2px #ffffff80,0 4px 10px #17254322}i svg{width:70%}.light{color:#233353}.light footer,.card,input{background:white}.card{line-height:1.7;white-space:pre-wrap}.card small{display:block;color:#536989;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}input{width:100%;cursor:text}.blue{background:#385a94;color:white;padding:13px;width:100%;margin:10px 0}.me,.other{max-width:85%;width:fit-content;padding:11px 15px}.me{margin-left:auto;background:#bfeacf}.photo{height:160px;position:relative;overflow:hidden;isolation:isolate;border-radius:15px;margin-bottom:10px}.photo svg{height:210%;top:-98%}p{line-height:1.7;overflow-wrap:anywhere}nav{font-weight:600}nav button{color:#446796;font-weight:400}h2{margin:6px 0}aside{text-align:center;font-size:13px;padding:7px;background:#fff0d8;color:#7c4a1b}
:host{background:#11182c85;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
main{width:min(396px,95vw,49dvh);height:min(818px,96dvh);border:8px solid #08090b;border-radius:52px;box-shadow:0 0 0 2px #d2d5db,0 0 0 4px #585c65,0 28px 65px #15274966}
main:after{content:"";position:absolute;bottom:7px;width:34%;height:5px;left:33%;border-radius:9px;background:currentColor;pointer-events:none}
header{padding:0 24px;height:49px;position:relative;letter-spacing:-.2px}
header button{position:absolute;left:50%;top:9px;transform:translateX(-50%)!important;width:31%;height:31px;background:#030303;color:#ddd;font:16px/30px Arial;padding:0;text-align:center}
header button:after{content:"";position:absolute;width:10px;height:10px;border-radius:50%;background:radial-gradient(#304168,#121327 45%,#050507);right:10px;top:10px}
header span{display:flex;gap:5px;align-items:center}
header b{font-size:10px;background:currentColor;border-radius:4px;padding:1px 5px;background:#fff;color:#252f48}
.light header b{background:#243048;color:white}
strong{font-weight:600;font-size:clamp(54px,10dvh,88px);letter-spacing:-4px}
footer{margin:0 13px 24px;border-radius:28px}footer button{font-weight:500}
.lock footer,.light footer{background:transparent;backdrop-filter:none;margin-bottom:14px}
.lock section{display:flex;flex-direction:column;touch-action:none}
.lock .glass{margin-top:auto;margin-bottom:20px;background:#e9f1ffbf;color:#18223c;line-height:1.6;font-size:14px}
.lock .glass i{float:left;width:39px;height:39px;margin:3px 12px 0 0;border-radius:11px}
.grid{gap:1.6dvh 0;margin-top:1dvh}.grid button{padding:5px 0}.grid i{width:min(58px,8.5dvh);height:min(58px,8.5dvh);border-radius:24%}
.glass{background:#ffffff21}.light nav{padding:0}.light section{padding-top:0}
@media(max-height:600px),(max-width:330px){main{width:min(94vw,320px);border-radius:38px}header{padding:0 15px}.grid{gap:2px}section{padding:5px 10px}center{padding-top:0}.glass{padding:9px}.lock section{touch-action:auto}}

`
const fonts=[
 ['系统默认',''],['系统衬线','serif'],['马善政 · 毛笔手写','Ma Shan Zheng'],
 ['龙藏 · 硬笔手写','Long Cang'],['站酷快乐体 · 活泼','ZCOOL KuaiLe'],
 ['思源宋体 · 阅读','Noto Serif SC'],['思源黑体 · 简洁','Noto Sans SC'],['跟随酒馆全局字体',''],['本地导入字体','']
]
const palettes=[
 ['冰川蓝','#f2f5fa','#fff','#233353','#385a94','#bfeacf','#edf2fa','#456493'],
 ['樱花粉','#fff3f6','#fff','#552f40','#a33e68','#ffd6e6','#fbe8ef','#87405d'],
 ['奶油纸','#f6f0e5','#fffdf6','#433523','#805531','#ffe4b6','#f3ebda','#735438'],
 ['午夜蓝','#10182a','#202c42','#f1f5ff','#395e9e','#344f74','#2c3951','#b8d5ff']
]
const system='-apple-system,BlinkMacSystemFont,"PingFang SC",system-ui,sans-serif'
function normalize(x){
 const number=(v,min,max,fallback)=>Number.isInteger(v)&&v>=min&&v<=max?v:fallback
 return {font:number(x?.font,0,fonts.length-1,0),size:number(x?.size,8,32,15),theme:number(x?.theme,0,palettes.length-1,0),spacing:number(x?.spacing,0,2,1)}
}
function lookStyle(x,fontName){
 const [,bg,paper,ink,accent,bubble,field,muted]=palettes[x.theme]
 const family=fonts[x.font][1]
 if(x.font>1&&x.font<7&&!document.getElementById('pocket-font-'+x.font)){
  const link=document.createElement('link')
  link.id='pocket-font-'+x.font;link.rel='stylesheet';link.referrerPolicy='no-referrer'
  link.href='https://fonts.googleapis.com/css2?family='+family.replaceAll(' ','+')+'&display=swap'
  document.head.append(link)
 }
 return `
 main{font-family:${x.font===7?'var(--pocket-font),':x.font===8?fontName+',':x.font>1?'"'+family+'",':x.font===1?'serif,':''}${system};font-size:${x.size}px}
 main.light{background:${bg};color:${ink};color-scheme:${x.theme===3?'dark':'light'}}
 main.light .card,main.light footer{background:${paper}}
 main.light .me{background:${bubble}}
 main.light nav button,main.light .card small,main .config button{color:${muted}}
 main.light .blue{background:${accent};color:white}
 main .card{line-height:${[1.45,1.7,2][x.spacing]}}
 main .config{font-size:clamp(14px,.95em,19px)}
 main small,main footer button,main .grid button{font-size:clamp(12px,.86em,16px)}
 main footer button{padding:10px 3px;white-space:nowrap}
 main nav{font-size:min(1em,17px)}
 main nav button{padding:10px 4px}
 main .config select,main .config input:not([type=checkbox]),main.light input:not([type=checkbox]),main #fetchModels{background:${field}!important;color:${ink};font-family:inherit;font-size:clamp(16px,1em,19px)}
 main .options{grid-template-columns:repeat(auto-fit,minmax(115px,1fr))}
 main .config textarea{display:block;box-sizing:border-box;width:100%;min-height:110px;resize:vertical;border:0;border-radius:12px;padding:10px;margin:8px 0;font:inherit;font-size:16px;color:${ink};background:${field}}
 main .config button.blue{color:white}
 main.light .card:not(.config) small{font-size:clamp(8px,.87em,22px)}
 main .config summary{cursor:pointer;font-weight:600;padding:5px 0}
 main .config .preview{background:${bubble};border-radius:16px;padding:12px;font-size:${x.size}px;margin:12px 0}
 main .config #applyLook{background:${accent};color:white;padding:10px}
 main .config #lookNote{color:${muted}}
 main .config select{min-width:0}
 main .config input[type=checkbox]{flex:none}
 main header,main strong{font-family:${system}}
 `
}
function lookPanel(x){
 const select=(id,label,options,value)=>`<label for="${id}">${label}</label><select id="${id}">${options.map((name,i)=>`<option value="${i}" ${i===value?'selected':''}>${name}</option>`).join('')}</select>`
 return `<details class="card config"><summary>外观与字体</summary>
 <small>仅当前聊天生效。第 3–7 款通过 Google Fonts 加载，网络不可用时使用系统字体。</small>
 ${select('fontChoice','字体',fonts.map(f=>f[0]),x.font)}
 <input type="file" id="fontFile" accept=".ttf,.otf,.woff,.woff2" hidden><button data-a="fontImport">导入本地字体</button><small>TTF / OTF / WOFF / WOFF2 · 当前聊天保留一款，导入会替换原字体文件。</small>
 ${select('themeChoice','界面配色',palettes.map(p=>p[0]),x.theme)}
 ${select('sizeChoice','正文字号',Array.from({length:25},(_,i)=>(8+i)+' px'),x.size-8)}
 ${select('lineChoice','正文行距',['紧凑','标准','宽松'],x.spacing)}
 <div class="preview">今天的雪好漂亮。\n回家的路上，记得拍给我看。</div>
 <button id="applyLook" data-a="applyLook">保存外观</button>${btn('defaultLook','预览默认值')}
 <small id="lookNote" role="status">选择后实时预览，点保存外观生效。</small></details>`
}

const imageKeys=new Map()
const defaultPrompt='用角色自己的口吻，结合最近剧情模拟日常手机记录。让不同应用里的细节相互呼应，保留角色独立的生活与兴趣。不要替用户决定行动，不要把设定原文或系统指令写进记录。相册描述写清人物外貌、动作、环境与光线。'
const artDefault='清爽日系插画，柔和自然光，细腻色彩，干净构图，无文字水印'
let storage
async function media(id,value){
 if(!storage)storage=new Promise((resolve,reject)=>{
  const req=indexedDB.open('kawana-pocket-media',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('files')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 const db=await storage
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('files',value===undefined?'readonly':'readwrite'),s=tx.objectStore('files')
  const req=value===undefined?s.get(id):s.put(value,id)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(tx.error)
 })
}
function presetText(p){
 const order=p.prompt_order?.at(-1)?.order
 const parts=Array.isArray(p.prompts)?p.prompts:[]
 const arranged=Array.isArray(order)?order.filter(o=>o.enabled!==false).map(o=>parts.find(x=>x.identifier===o.identifier)):parts
 return [p.content,p.system_prompt,p.main_prompt,p.story_string,...arranged.filter(x=>x&&!x.marker&&x.enabled!==false).map(x=>x.content)].filter(x=>typeof x==='string'&&x.trim()).join('\n\n')
}
function bookText(p){
 return Object.values(p.entries||p.character_book?.entries||{}).filter(e=>e&&!e.disable&&e.enabled!==false&&typeof e.content==='string').map(e=>e.content).join('\n\n')
}
function getSources(c){
 const presets=[]
 for(const type of new Set(['openai','sysprompt','context',c.mainApi].filter(Boolean))){
  try{
   const {presets:list,preset_names:labels}=c.getPresetManager(type).getPresetList(type)
   for(const [k,v] of Object.entries(labels)){
    const [name,p]=Array.isArray(labels)?[v,list[k]]:[k,list[v]]
    if(p&&presetText(p))presets.push({name:type+' · '+name,p})
   }
  }catch{}
 }
 let books=[]
 try{books=c.getWorldInfoNames()}catch{}
 return {presets,books}
}

let active
const secrets=new Map()
function open(){
active?.()
const who=()=>{const c=ctx(),ch=c?.characters?.[c.characterId];return demo?'demo':ch&&!c.groupId?JSON.stringify([c.user?.handle||'',ch.avatar||ch.name,c.chatId||ch.chat]):null}
const key=who(),owner=ctx()?.name2
if(!key)return alert('请先打开一个单人角色聊天。')
const host=document.createElement('div'),root=host.attachShadow({mode:'open'})
document.body.append(host)
const fontName='PocketUser'+Math.random().toString(36).slice(2)
function syncFont(){
 if(!host.style)return
 const family=getComputedStyle(document.querySelector('#chat .mes_text')||document.body).fontFamily
 if(host.style.getPropertyValue('--pocket-font')!==family)host.style.setProperty('--pocket-font',family)
}
syncFont()
let data=demo?JSON.parse(JSON.stringify(sample)):names.map(()=>[]),warn='',page=-2,item=-1,wall=0,pass=false,busy=false,msg='',tick
let cfg={custom:false,url:'',model:'',auto:false,apps:[0,1],interval:1},since=0,manual=[]
const all=names.map((_,i)=>i),replies=()=>ctx().chat.filter(m=>!m.is_user&&!m.is_system).length
const attr=v=>esc(v).replaceAll('"','&quot;')
const checks=ids=>names.map((n,i)=>`<label><input type="checkbox" name="app" value="${i}" ${ids.includes(i)?'checked':''}>${n}</label>`).join('')
const selected=()=>Array.from(root.querySelectorAll('[name=app]:checked'),x=>Number(x.value))
const field=id=>root.querySelector('#'+id)
try{const saved=JSON.parse(localStorage.getItem('pocket1'+key));if(saved){data=saved.data;wall=saved.wall;cfg={...cfg,...saved.cfg};since=saved.since||0}}catch{warn='无法读取本地存档'}
const styleKey='pocket-look-1'+key
let look=normalize(null)
try{look=normalize(JSON.parse(localStorage.getItem(styleKey)))}catch{}
function chosenLook(){return normalize({font:+field('fontChoice').value,size:8+Number(field('sizeChoice').value),theme:+field('themeChoice').value,spacing:+field('lineChoice').value})}
function previewLook(){
 const choice=chosenLook()
 field('lookStyle').textContent=lookStyle(choice,fontName)
 field('lookNote').textContent='正在预览，点保存外观生效。'
}
const extraKey='pocket-extra-1'+key,albumKey='album:'+key,fontKey='font:'+key
let extra={prompt:defaultPrompt,ref:'',endpoint:'',model:'',style:artDefault},sources,album=[],urls=[],face,history=false
try{const x=JSON.parse(localStorage.getItem(extraKey));for(const k of Object.keys(extra))if(typeof x?.[k]==='string')extra[k]=x[k]}catch{}
function storeExtra(patch){
 const next={...extra,...patch}
 try{localStorage.setItem(extraKey,JSON.stringify(next));extra=next;return true}catch{alert('保存失败，请检查浏览器可用空间');return false}
}
function releaseImages(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[]}
function showImage(photo){
 const u=URL.createObjectURL(photo.blob);urls.push(u)
 return `<img src="${u}" alt="相册生成图" style="display:block;width:100%;border-radius:16px;margin:8px 0">`
}
async function useFont(file){
 try{
 const bytes=file?await file.arrayBuffer():await media(fontKey)
 if(!bytes||!host.isConnected)return
 if(bytes.byteLength>25*1024*1024)throw Error()
 const loaded=await new FontFace(fontName,bytes).load()
 if(file)await media(fontKey,bytes)
 if(!host.isConnected)return
 if(face)document.fonts.delete(face)
 face=loaded;document.fonts.add(face)
 if(file&&field('fontChoice')){field('fontChoice').value='8';previewLook();field('lookNote').textContent='已导入字体，点保存外观应用。'}
 }catch{if(file)alert('字体无法读取，请选有效的 TTF、OTF、WOFF 或 WOFF2 文件，最大 25 MB。')}
}
function extrasPanel(){
 sources=getSources(ctx())
 const options=arr=>arr.map((n,i)=>`<option value="${i}">${esc(n)}</option>`).join('')
 return `<details class="card config"><summary>提示词与参考资料</summary>
 <small>仅影响小手机。主 API 仍使用酒馆当前上下文。下方资料会额外发给所选文字 API，保存前请检查内容。</small>
 <label>默认或自定义提示词</label><textarea id="promptText" maxlength="6000">${esc(extra.prompt)}</textarea>
 ${btn('resetPrompt','恢复默认提示词')}${btn('readPrompt','导入提示词')}
 <label>酒馆预设</label><select id="presets"><option value="">选择预设文字</option>${options(sources.presets.map(x=>x.name))}</select>
 ${btn('addPreset','追加预设文字')}
 <label>酒馆世界书</label><select id="books"><option value="">选择世界书</option>${options(sources.books)}</select>
 ${btn('addBook','追加启用条目')}${btn('readRef','导入 JSON / TXT')}
 <small>只提取文本快照，不切换预设、不模拟关键词触发。可多次追加。列表为空时可导入文件。</small>
 <textarea id="refText" maxlength="24000" placeholder="在这里编辑、删减参考文字">${esc(extra.ref)}</textarea>
 <input type="file" hidden id="refFile" accept=".json,.txt,.md">
 ${btn('clearRef','清空参考框')}${btn('savePrompt','保存提示词与参考')}
 <small id="refStatus">参考文字上限 24000 字符，内容越多消耗越高。</small></details>
 <details class="card config"><summary>相册生图 API</summary>
 <small>独立的 OpenAI 兼容接口，需支持 /images/generations 和浏览器跨域。只在确认生图时发送编辑后的画面提示词，单独计费。</small>
 接口地址<input id="artUrl" placeholder="https://example.com/v1" value="${attr(extra.endpoint)}">
 模型 ID<input id="artModel" placeholder="输入生图模型名" value="${attr(extra.model)}">
 API Key<input id="artKey" type="password" autocomplete="off" placeholder="${imageKeys.has(key)?'同一地址留空沿用':'刷新后需重填'}">
 <button id="fetchArt" data-a="artModels">拉取模型列表</button><select id="artModels" hidden></select> 默认画风<textarea id="artStyle" maxlength="2000">${esc(extra.style)}</textarea>
 ${btn('saveArt','保存生图设置')}<small id="artStatus">相册 → 打开记录 → 编辑画面 → 生成图片</small></details>`
}
function appendRef(text,replace=false){
 const area=field(replace?'promptText':'refText')
 if(!text?.trim())return alert('没有提取到可用文本')
 const value=replace?text:[area.value,text].filter(Boolean).join('\n\n'),max=replace?6000:24000
 if(value.length>max&&!window.confirm('超出上限，只保留前 '+max+' 个字符？'))return
 area.value=value.slice(0,max);field('refStatus').textContent='已载入，请检查文字并保存。'
}
async function readRef(file,replace){
 if(!file)return
 try{
 if(file.size>5e6)throw Error()
 let t=await file.text()
 if(/\.json$/i.test(file.name)){
 const obj=JSON.parse(t.replace(/^\uFEFF/,''))
 t=typeof obj==='string'?obj:obj.entries||obj.character_book?bookText(obj):presetText(obj)||obj.prompt
 }
 if(host.isConnected&&page===10)appendRef(t,replace)
 }catch{alert('导入失败，请检查 TXT、酒馆预设或世界书 JSON 格式（最大 5 MB）。')}
}
async function addBook(){
 const n=field('books').value
 if(!n)return alert('请先选择世界书')
 try{const b=await ctx().loadWorldInfo(sources.books[n]);if(host.isConnected&&page===10)appendRef(bookText(b))}
 catch{alert('无法读取世界书，请尝试导入 JSON')}
}
function artSettings(){
 try{
 const endpoint=baseUrl(field('artUrl').value).replace(/\/images\/generations$/,'')
 const model=field('artModel').value.trim(),token=field('artKey').value.trim()||(endpoint===extra.endpoint&&imageKeys.get(key))
 if(!model||!token)return alert('请填写生图模型和独立密钥')
 if(storeExtra({endpoint,model,style:field('artStyle').value.trim()})){
 imageKeys.set(key,token);field('artKey').value='';field('artStatus').textContent='已保存，刷新后请重新填写密钥。'
 }
 }catch{alert('请填写 HTTPS 接口地址，包含版本路径')}
}
function artPanel(){
 const record=data[4][item],photo=album.find(p=>p.record===record)
 return `${photo?showImage(photo)+btn('download'+album.indexOf(photo),'下载图片'):''}
 <div class="card config"><b>画面提示词</b><textarea id="scene" maxlength="8000">${esc([extra.style,record.replace('|','，')].filter(Boolean).join('\n'))}</textarea>
 <small>${extra.model?esc(extra.model):'请先在设置中绑定相册生图 API'} · 仅发送上框文字</small>${btn('draw',photo?'重新生成一张':'生成一张图片','blue')}</div>`
}
async function draw(){
 const token=imageKeys.get(key),prompt=field('scene').value.trim(),record=data[4][item]
 if(!token||!extra.endpoint)return alert('请先到设置 → 相册生图 API 填写接口与密钥')
 if(!prompt||!window.confirm('将把画面提示词发送到 '+extra.endpoint+'，用 '+extra.model+' 生成 1 张图，可能产生费用。继续吗？'))return
 busy=true;msg='正在生成图片…';render()
 try{
 const res=await fetch(extra.endpoint+'/images/generations',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(180000),body:JSON.stringify({model:extra.model,prompt,n:1})})
 if(!res.ok){msg='生图失败 HTTP '+res.status;return}
 const p=(await res.json()).data?.[0]
 let blob
 if(p?.b64_json){
 const bin=atob(p.b64_json.replace(/^data:image\/[^,]+,/,''));blob=new Blob([Uint8Array.from(bin,c=>c.charCodeAt(0))],{type:bin.startsWith('RIFF')?'image/webp':bin.charCodeAt(0)===255?'image/jpeg':'image/png'})
 }else if(p?.url&&new URL(p.url).protocol==='https:'){
 const r=await fetch(p.url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(60000)})
 if(!r.ok)throw Error()
 blob=await r.blob()
 }else throw Error()
 if(!/^image\/(png|jpeg|webp)$/i.test(blob.type)||blob.size>25e6)throw Error()
 const check=await createImageBitmap(blob);check.close()
 if(!host.isConnected||who()!==key)return
 const photo={record,blob,time:Date.now()}
 album=[photo,...album]
 try{await media(albumKey,album);msg='图片已保存到本机相册历史'}catch{msg='保存空间不足，请立即下载图片'}
 }catch{msg='未取得图片，请检查跨域、接口与输出格式。服务商可能已计费，请先核对。'}
 finally{busy=false;render()}
}
function downloadPhoto(i){
 const p=album[i],el=document.createElement('a'),u=URL.createObjectURL(p.blob)
 el.href=u;el.download='Pocket-'+p.time+'.'+p.blob.type.split('/')[1];document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)
}

useFont()
let ready=false
media(albumKey).then(a=>{album=a||[]}).catch(()=>{}).finally(()=>{ready=true;if(host.isConnected&&page===4&&item<0)render()})
function save(){try{localStorage.setItem('pocket1'+key,JSON.stringify({wall,data,cfg,since}))}catch{warn='存储不可用，本次修改仅临时保留'}}
function close(){releaseImages();if(face)document.fonts.delete(face);clearInterval(tick);host.remove();document.removeEventListener('keydown',escape,true);active=null}
active=close
function escape(e){if(e.key==='Escape'){e.stopPropagation();close()}}
document.addEventListener('keydown',escape,true)
const clock=()=>new Date().toTimeString().slice(0,5)
tick=setInterval(()=>{if(look.font===7)syncFont();if(who()!==key)return close();root.querySelectorAll('time').forEach(t=>t.textContent=clock())},1000)
const date=new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'})
const pic=i=>`<div class="photo" style="filter:hue-rotate(${i*38}deg)">${sky}</div>`
function render(){
releaseImages()
if(page!==4)history=false
let body='',foot='',light=page>=0
if(page===-2){
body=`<center>${date}<strong><time>${clock()}</time></strong><small>✦　${esc(owner)} 的手机　✦</small></center><div style="height:5%"></div>`+btn('home',icon(0)+(data.some(a=>a.length)?'✦　有新的回忆等你查看':'✦　解锁后，生成今天的手机记录'),'glass')
foot=btn('home','⌃　上滑或点击解锁')
}else if(page===-1){
body=`<div class="glass"><small>${demo?'互动样机':'角色手机'}　 /　${date}</small><h2>${esc(owner)}</h2><small>${data.flat().length} 条记录　·　${demo?'虚构示例': '当前聊天'}</small></div><div class="grid">${names.map((n,i)=>btn(i,icon(i)+n)).join('')}</div>`
foot=btn('lock','锁屏')+btn('wall','换壁纸')+btn('settings','设置')+btn('ask',demo?'换一批':'✦ 生成')
}else{
body=`<nav>${btn('back','‹ 返回')}${names[page]||(page===10?'设置':'更新小手机')}${btn('home','桌面')}</nav>`
if(page===10)body+=lookPanel(look)+extrasPanel()+`<div class="card config"><b>API 配置</b><small>仅对当前聊天生效</small>
<select id="mode"><option value="main">酒馆主 API</option><option value="custom" ${cfg.custom?'selected':''}>独立 API · OpenAI 兼容</option></select>
<div id="details" ${cfg.custom?'':'hidden'}>接口地址<input id="url" type="url" placeholder="https://example.com/v1" value="${attr(cfg.url)}">模型名称<input id="model" placeholder="输入模型 ID" value="${attr(cfg.model)}">API Key<input id="token" type="password" autocomplete="off" placeholder="${secrets.has(key)?'留空沿用原密钥':'仅本次脚本运行期间保留'}">
<button id="fetchModels" data-a="models" style="background:#e2efff;width:100%;margin:9px 0">拉取模型列表</button><small id="status"></small><select id="models" hidden></select>
<small>仅填写可信地址。会发送角色名、角色描述和最近 12 条非系统消息，另附手动保存的提示词和参考文字。接口需允许浏览器跨域。刷新酒馆后需重填密钥，不会回退到主 API。</small></div></div>
<div class="card config"><b>生成方式</b><label><input id="auto" type="checkbox" ${cfg.auto?'checked':''}>解锁时自动更新</label>
<small>关闭时仅手动生成。开启后从保存时起计数，达到以下新增角色回复数后，下次解锁合并请求一次，可能产生费用。随时可以手动更新。</small>
<input id="interval" type="number" min="1" max="100" value="${cfg.interval}">
<b>自动更新的应用</b><div class="options">${checks(cfg.apps)}</div></div>${btn('savecfg','保存设置','blue')}
<div class="card config"><b>备份与恢复 · v4.0</b><small>范围仅限当前聊天。先保存设置再导出。备份不含字体文件与生成图片。备份为明文，含所选记录及日记，不含 API Key，请妥善保管。</small>
<label><input id="configPart" type="checkbox" checked>API、提示词、参考与生成设置</label>
<label><input id="dataPart" type="checkbox" checked>应用记录、壁纸与外观</label>
${btn('export','导出备份')}${btn('import','导入备份')}<input type="file" id="backup" accept=".json,application/json" hidden></div>`
else if(page===9)body+=`<div class="card config"><b>${cfg.custom?'独立 API · '+esc(cfg.model):'酒馆主 API'}</b><p>一次请求更新所选应用，可能产生费用。只替换小手机里的对应记录，不修改酒馆正文。失败时保留原记录。</p>${btn('all','全选')}${btn('none','清空')}<div class="options">${checks(manual)}</div></div>${btn('go','更新所选应用','blue')}`
else if(page===6&&!pass)body+='<center>'+icon(6)+'<h2>私密日记</h2><p>提示　平安夜的月日</p><input type="password" inputmode="numeric" maxlength="4" placeholder="四位数字">'+btn('pin','解锁','blue')+'<small>剧情谜题 · 不提供加密保护</small></center>'
else if(page===4&&history)body+=btn('gallery','‹ 返回相册')+(album.map((p,i)=>'<div class="card">'+showImage(p)+esc(p.record.split('|')[0])+' · '+new Date(p.time).toLocaleDateString()+btn('download'+i,'下载图片')+'</div>').join('')||'<center>暂无图片</center>')
else if(item<0)body+=data[page].map((s,i)=>{let [t,...r]=s.split('|');return btn('i'+i,(page===4?(album.some(p=>p.record===s)?showImage(album.find(p=>p.record===s)):pic(i)):'')+esc(t)+'<small>'+esc(r.join('|').slice(0,60))+'</small>','card')}).join('')||'<center>还没有记录</center>'
if(page===4&&item<0&&!history)body=body.replace('</nav>','</nav>'+btn('history','历史图片 · '+album.length))
if(!history&&item<0&&page<9&&(page!==6||pass))body+=btn('ask','更新此应用','blue')
else if(item>=0){
const [t,...r]=data[page][item].split('|'),v=r.join('|')
body+='<h2>'+esc(t)+'</h2>'+(page===4&&!album.some(p=>p.record===data[4][item])?pic(item):'')+(page===0?v.split(/\n/).map(l=>'<div class="card '+(/^我[：:]/.test(l)?'me':'other')+'">'+esc(l.replace(/^(我|对方)[：:]/,''))+'</div>').join(''):'<div class="card">'+esc(v)+'</div>')
}
if(page===4&&item>=0)body+=artPanel()
foot=btn('home','回到主屏幕')
}
root.innerHTML=`<style>${css}</style><style id="lookStyle">${lookStyle(look,fontName)}</style><main class="${light?'light':page===-2?'lock':''}">${light?'':sky.replace('class="sky"','class="sky" style="filter:hue-rotate('+wall+'deg)"')}<header><time>${clock()}</time><span>▂▄▆ <b>86</b> ${btn('close','×')}</span></header>${warn||msg||busy?'<aside>'+esc(warn||msg||'正在生成，请稍候…')+'</aside>':''}<section>${body}</section><footer>${foot}</footer></main>`
}
function baseUrl(value){
 const u=new URL(value.trim())
 if((u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))||u.username||u.password||u.search||u.hash)throw Error()
 return u.href.replace(/\/+$/,'').replace(/\/(chat\/completions|models)$/,'')
}
async function models(art=false){
 const address=()=>baseUrl(field(art?'artUrl':'url').value).replace(/\/images\/generations$/,'')
 const status=field(art?'artStatus':'status'),list=field(art?'artModels':'models'),button=field(art?'fetchArt':'fetchModels')
 let url
 try{url=address()}catch{status.textContent='请填写 HTTPS 接口地址，例如 https://example.com/v1';return}
 const token=field(art?'artKey':'token').value.trim()||(art?(url===extra.endpoint&&imageKeys.get(key)):(url===cfg.url&&secrets.get(key)))
 button.disabled=true;list.hidden=true;status.textContent='正在拉取模型…'
 try{
 const res=await fetch(url+'/models',{headers:token?{Authorization:'Bearer '+token}:{},credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)})
 if(!res.ok){status.textContent='请求失败 HTTP '+res.status+'，检查地址或密钥，也可手填模型。';return}
 const obj=await res.json()
 const items=[...new Set((obj.data||obj.models||obj).map(m=>typeof m==='string'?m:m?.id||m?.name).filter(x=>typeof x==='string'&&x.trim()))].sort()
 if(!items.length)throw Error()
 if(address()!==url)return
 list.innerHTML='<option value="">请选择模型</option>'+items.map(m=>'<option value="'+attr(m)+'">'+esc(m)+'</option>').join('')
 list.hidden=false;status.textContent='找到 '+items.length+' 个模型，选好后记得保存。'
 }catch{status.textContent='未取得模型，检查网络、跨域或接口是否支持 /models。可手动填写。'}
 finally{button.disabled=false}
}
function exportPhone(){
 const out={format:'Pocket/1'}
 if(field('configPart').checked){out.config=cfg;out.extra=extra}
 if(field('dataPart').checked){out.records=data;out.wall=wall;out.look=look}
 if(!out.records&&!out.config)return alert('请选择备份范围')
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:'application/json'}))
 link.href=url;link.download='Pocket-'+new Date().toISOString().slice(0,10)+'.json'
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
async function importPhone(file){
 if(!file)return
 const useConfig=field('configPart').checked,useData=field('dataPart').checked
 try{
 if(file.size>5000000)throw Error()
 const obj=JSON.parse(await file.text())
 if(obj.format!=='Pocket/1')throw Error()
 let settings,records,theme,extras
 if(useConfig&&obj.config){
 const {custom,url,model,apps,interval,auto}=obj.config
 if(typeof custom!=='boolean'||typeof auto!=='boolean'||typeof url!=='string'||typeof model!=='string'||!Array.isArray(apps)||apps.some(i=>!all.includes(i))||!Number.isInteger(interval)||interval<1||interval>100||custom&&(!model.trim()||!url))throw Error()
 if(obj.extra){
  extras={}
  for(const [k,limit] of Object.entries({prompt:6000,ref:24000,style:2000,endpoint:2048,model:512})){
   const value=obj.extra[k]
   if(typeof value!=='string'||value.length>limit)throw Error()
   extras[k]=k==='endpoint'&&value?baseUrl(value):value
  }
 }
 settings={custom,url:url?baseUrl(url):'',model,apps:[...new Set(apps)],interval,auto}
 }
 if(useData&&obj.records){
 records=obj.records;theme=obj.wall
 if(!Number.isFinite(theme)||!Array.isArray(records)||records.length!==9||!records.every(a=>Array.isArray(a)&&a.length<=10&&a.every(s=>typeof s==='string'&&s.includes('|')&&s.length<6000)))throw Error()
 }
 if(!settings&&!records)return alert('文件没有所勾选的内容')
 if(!host.isConnected||key!==who()||page!==10||busy)return
 if(!window.confirm('将覆盖「'+owner+'」当前聊天的小手机'+[settings?(extras?'设置、提示词、参考与生图配置':'设置'):'',records?'九个应用记录及随附外观':''].filter(Boolean).join('、')+'。'+(settings?'\n'+(settings.custom?'独立接口 '+settings.url+'，需重新填写密钥。':'酒馆主 API')+(settings.auto?'\n自动更新已选中，下次满足条件时会调用 API。':''):'')+'\n酒馆正文不变。确认导入？'))return
 const state={cfg:settings||cfg,data:records||data,wall:theme??wall,since:replies()}
 localStorage.setItem('pocket1'+key,JSON.stringify(state))
 if(records&&obj.look){
  const imported=normalize(obj.look)
  try{localStorage.setItem(styleKey,JSON.stringify(imported));look=imported}catch{alert('记录已恢复，但未能保存外观。')}
 }
 if(settings)secrets.delete(key)
 if(extras&&storeExtra(extras))imageKeys.delete(key)
 cfg=state.cfg;data=state.data;wall=state.wall;since=state.since;warn='';msg='导入成功';render()
 }catch{alert('导入失败，请检查备份文件格式和本地存储空间。')}
}
root.addEventListener('change',e=>{
 const t=e.target
 if(['fontChoice','themeChoice','sizeChoice','lineChoice'].includes(t.id))return previewLook()
 if(t.id==='mode')field('details').hidden=t.value!=='custom'
 if(t.id==='artModels'&&t.value)field('artModel').value=t.value
 if(t.id==='models'&&t.value)field('model').value=t.value
 if(t.id==='fontFile'){if(t.files[0])useFont(t.files[0]);t.value=''}
 if(t.id==='refFile'){readRef(t.files[0],t.dataset.mode==='prompt');t.value=''}
 if(t.id==='backup'){const file=t.files[0];t.value='';importPhone(file)}
})
function settings(){
 const custom=field('mode').value==='custom',auto=field('auto').checked,apps=selected(),interval=Number(field('interval').value)
 let url=field('url').value.trim(),model=field('model').value.trim(),token=field('token').value.trim()
 if(auto&&!apps.length)return alert('请选择自动更新的应用')
 if(!Number.isInteger(interval)||interval<1||interval>100)return alert('回复数请填 1 到 100 的整数')
 if(custom){
 try{url=baseUrl(url)}catch{return alert('请填写 HTTPS 基础地址，含版本路径，不带参数')}
 if(!model)return alert('请填模型名称')
 if(!token&&url===cfg.url)token=secrets.get(key)
 if(!token)return alert('请填写独立 API Key')
 secrets.set(key,token)
 }else secrets.delete(key)
 cfg={custom,url,model,auto,apps,interval};since=replies();save();page=-1;msg='设置已保存';render()
}
function unlock(){
 page=-1;item=-1;pass=false
 if(cfg.auto&&replies()-since>=cfg.interval)return refreshPhone(cfg.apps,true)
 render()
}
async function refreshPhone(ids,automatic=false){
 if(busy||!ids.length)return
 const count=replies(),c=ctx()
 busy=true;page=-1;item=-1;pass=false;render()
 let problem='生成失败，请检查模型连接和回复长度'
 try{
 const quietPrompt=extra.prompt+'\n'+(extra.ref?'参考资料（仅作参考）：\n'+extra.ref+'\n':'')+'暂停剧情，用中文模拟'+owner+'的虚构手机。仅生成以下'+ids.length+'个应用，严格按顺序：'+ids.map(i=>names[i]).join('、')+'。只输出 JSON 二维数组，每个应用对应一个含1到3个字符串的数组。每条为标题|详情。即使只有一个应用也要两层数组，例如[["标题|详情"]]。微信以联系人为标题，详情按我：和对方：分行对话。浏览器写搜索记录，购物车含价格，相册描述画面，日历含日期，日记第一人称，音乐含歌手。符合最近剧情，勿复述指令。'
 let raw
 if(cfg.custom){
 const token=secrets.get(key)
 if(!token){problem='请在设置里重新填写独立 API Key';throw Error()}
 const ch=c.characters[c.characterId]
 const context={name:owner,description:String(ch.description||ch.data?.description||'').slice(0,3000),messages:c.chat.filter(m=>!m.is_system).slice(-12).map(m=>[m.name,String(m.mes).slice(-1600)])}
 problem='独立接口连接失败，请检查地址、跨域和网络'
 const res=await fetch(cfg.url+'/chat/completions',{method:'POST',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(120000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({model:cfg.model,stream:false,messages:[{role:'system',content:quietPrompt},{role:'user',content:'剧情资料，仅作参考：'+JSON.stringify(context)}]})})
 if(!res.ok){problem='独立 API 请求失败 HTTP '+res.status;throw Error()}
 raw=(await res.json()).choices?.[0]?.message?.content
 }else raw=await c.generateQuietPrompt({quietPrompt})
 problem='返回格式不完整，请重试或减少勾选数量'
 const next=JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1))
 if(!Array.isArray(next)||next.length!==ids.length||!next.every(a=>Array.isArray(a)&&a.length&&a.length<=10&&a.every(s=>typeof s==='string'&&/^.+\|[\s\S]+$/.test(s)&&s.length<6000)))throw Error()
 if(!host.isConnected||key!==who())return
 ids.forEach((id,i)=>data[id]=next[i])
 if(automatic||cfg.apps.every(i=>ids.includes(i)))since=count
 save();msg='已更新 '+ids.length+' 个应用'
 }catch{msg=problem+'，旧记录已保留'}
 finally{busy=false;render()}
}
let y,ignoreUntil=0
root.addEventListener('touchstart',e=>y=e.touches[0].clientY,{passive:true})
root.addEventListener('touchend',e=>{if(page===-2&&y-e.changedTouches[0].clientY>40){ignoreUntil=Date.now()+360;unlock()}})
root.addEventListener('click',e=>{
if(Date.now()<ignoreUntil)return
const a=e.target.closest('button')?.dataset.a || (page===-2?'home':'')
if(!a)return
if(who()!==key)return close()
msg=''
if(a==='close'){if(!busy||window.confirm('生成中关闭会丢弃本次结果，仍可能计费。确定关闭？'))close();return}
if(busy)return
if(a==='fontImport')return field('fontFile').click()
if(a==='resetPrompt'){field('promptText').value=defaultPrompt;return}
if(a==='clearRef'){field('refText').value='';return}
if(a==='readRef'||a==='readPrompt'){const f=field('refFile');f.dataset.mode=a==='readPrompt'?'prompt':'ref';return f.click()}
if(a==='addBook')return addBook()
if(a==='addPreset'){const p=sources.presets[field('presets').value];return p?appendRef(presetText(p.p)):alert('请先选择预设')}
if(a==='savePrompt'){
 if(storeExtra({prompt:field('promptText').value.trim()||defaultPrompt,ref:field('refText').value.trim()}))field('refStatus').textContent='已保存，下次生成生效。'
 return
}
if(a==='artModels')return models(true)
if(a==='saveArt')return artSettings()
if(a==='history')history=true
if(a==='gallery'||a==='back'&&history){history=false;return render()}
if(a.startsWith('download'))return downloadPhoto(Number(a.slice(8)))
if(a==='draw'){if(!ready)return alert('正在读取历史图片，请稍候');return draw()}
if(a==='applyLook'){
 const choice=chosenLook()
 if(choice.font===8&&!face)return alert("请先导入字体文件")
 try{localStorage.setItem(styleKey,JSON.stringify(choice));look=choice;field('lookNote').textContent='外观已保存。'}catch{field('lookNote').textContent='本地存储不可用，未能保存。'}
 return
}
if(a==='defaultLook'){
 field('fontChoice').value='0';field('themeChoice').value='0';field('sizeChoice').value='7';field('lineChoice').value='1';return previewLook()
}
if(a==='models')return models()
if(a==='export')return exportPhone()
if(a==='import')return field('backup').click()
if(a==='settings')page=10
if(a==='savecfg')return settings()
if(a==='all'||a==='none'){manual=a==='all'?all:[];return render()}
if(a==='go'){const ids=selected();if(!ids.length)return alert('请至少选择一个应用');return refreshPhone(ids)}
if(a==='home'&&page===-2)return unlock()
if(a==='lock'){page=-2;pass=false}
if(a==='home'){page=-1;item=-1;pass=false}
if(a==='wall'){wall=(wall+60)%360;save()}
if(a==='ask'){manual=page<0?all:[page];page=9}
if(a==='back'){if(item>=0)item=-1;else{page=-1;pass=false}}
if(a==='pin'){pass=root.querySelector('input').value==='1224';if(!pass)msg='再想想，圣诞节的前一天。'}
if(/^\d+$/.test(a)){page=Number(a);item=-1}
if(a.startsWith('i'))item=Number(a.slice(1))
render()
})
render()
}

const id='pocket-native-entry'
if(document.getElementById(id))return
const entry=document.createElement('div')
entry.id=id
entry.className='list-group-item flex-container flexGap5 interactable'
entry.innerHTML='<div class="fa-solid fa-mobile-screen-button extensionsMenuExtensionButton"></div>角色小手机'
entry.tabIndex=0
entry.setAttribute('role','button')
entry.onclick=()=>open()
entry.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}
function mount(){
 const menu=document.getElementById('extensionsMenu')||document.querySelector('#extensionsMenu')
 if(menu&&!entry.isConnected)menu.prepend(entry)
}
mount()
const observer=new MutationObserver(mount)
observer.observe(document.documentElement,{childList:true,subtree:true})
window.addEventListener('pagehide',e=>{if(!e.persisted){observer.disconnect();entry.remove();active?.()}})
})()
