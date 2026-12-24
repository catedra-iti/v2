
const adminPage=location.pathname.endsWith('admin.html')
const db=supabase.createClient('https://bdghyrhmgzoxsyqnbpym.supabase.co','sb_publishable_0UKizNyAMQdOn3IEgvVEfA_uJk6g4If',{auth:{storage:sessionStorage,persistSession:adminPage,detectSessionInUrl:false,autoRefreshToken:adminPage}})
const $=q=>document.querySelector(q),app=$('#app'),modal=$('#dialog')
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const assets={"./ciclul2/Programe de studii la distanță/studii_planuri_FFMTI_CII_Tehnologii_informationale_si_de_comunicare_in_instruire_120_distanta_2024 .pdf":"./iti-001.pdf","./fotografii/8. DSC05705 (1).jpg":"./poze/iti-002.jpg","./fotografii/6. DSC05704.jpg":"./poze/iti-003.jpg","./fotografii/1. Y DSC05694.jpg":"./poze/iti-004.jpg","./ciclul1/Informatica.docx":"./iti-005.docx","./fotografii/Premianti Olimpada 2024.jpg":"./poze/iti-006.jpg","./fotografii/Premianti Olimpada 2023.jpg":"./poze/iti-007.jpg","./ciclul1/invatamant cu frecventa redusa/Informatica_SE.pdf":"./iti-008.pdf","./ciclul2/Inovatii-in-Educatie-si-Leadership-Digital.pdf":"./iti-009.pdf","./ciclul1/Matematica-si-Informatica.pdf":"./iti-010.pdf","./ciclul1/Fizica-si-Informatica.pdf":"./iti-011.pdf","./ciclul1/Informatica_f.pdf":"./iti-012.pdf","./ciclul2/studii_planrui_FFMTI_CII_Tehnologii_de_creare_120_2021.pdf":"./iti-013.pdf","./ciclul2/studii_planuri_FFMTI_TIC_instruire_120_2022.pdf":"./iti-014.pdf","./foto catedra/fmti 95 ani copy.jpg":"./poze/iti-015.jpg","./foto catedra/citi 40 de ani.jpg":"./poze/iti-016.jpg","./foto catedra/43.jpg":"./poze/iti-017.jpg","./foto catedra/10.jpg":"./poze/iti-018.jpg","./foto catedra/22.jpg":"./poze/iti-019.jpg","./foto catedra/7.jpg":"./poze/iti-020.jpg","./foto catedra/8.jpg":"./poze/iti-021.jpg","./foto catedra/20.jpg":"./poze/iti-022.jpg","./foto catedra/42.jpg":"./poze/iti-023.jpg","./foto catedra/41.jpg":"./poze/iti-024.jpg","./conferinta studenteasca/659638009_122183431772835195_1443761851665853884_n.jpg":"./poze/iti-025.jpg","./conferinta studenteasca/659799932_122183431460835195_3832111940224155701_n.jpg":"./poze/iti-026.jpg","./conferinta studenteasca/660468167_122183431502835195_3524405523568940118_n.jpg":"./poze/iti-027.jpg","./conferinta studenteasca/660014753_122183432792835195_7429878996897776746_n.jpg":"./poze/iti-028.jpg","./foto catedra/31.jpg":"./poze/iti-029.jpg","./conferinta studenteasca/660857714_122183432396835195_8105464237259248858_n.jpg":"./poze/iti-030.jpg","./fotografii/21 iulie 1.jpg":"./poze/iti-031.jpg","./foto catedra/38.jpg":"./poze/iti-032.jpg","./conferinta studenteasca/660131907_122183431616835195_5029770175357778819_n.jpg":"./poze/iti-033.jpg","./foto catedra/0.jpg":"./poze/iti-034.jpg","./foto catedra/12.jpg":"./poze/iti-035.jpg","./conferinta studenteasca/662884254_122183431766835195_6731352603145573769_n.jpg":"./poze/iti-036.jpg","./foto catedra/26.jpg":"./poze/iti-037.jpg","./conferinta studenteasca/660066274_122183431646835195_1836193841087198118_n.jpg":"./poze/iti-038.jpg","./conferinta studenteasca/661134416_122183433026835195_6313603817688909850_n.jpg":"./poze/iti-039.jpg","./conferinta studenteasca/662715410_122183432438835195_3527621051134683663_n.jpg":"./poze/iti-040.jpg","./conferinta studenteasca/659852207_122183432102835195_138163403429288966_n.jpg":"./poze/iti-041.jpg","./foto catedra/24.jpg":"./poze/iti-042.jpg","./conferinta studenteasca/660864288_122183433332835195_6379654880699137263_n.jpg":"./poze/iti-043.jpg","./cv/cvGloba  Angela 28.04.2026.pdf":"./iti-044.pdf","./fotografii/Liubomir Chiriac.png":"./poze/iti-045.png","./foto catedra/13.jpg":"./poze/iti-046.jpg","./conferinta studenteasca/660326818_122183432516835195_3278285935065163436_n.jpg":"./poze/iti-047.jpg","./conferinta studenteasca/659740443_122183432942835195_2105269260457279348_n.jpg":"./poze/iti-048.jpg","./conferinta studenteasca/660789811_122183431868835195_6106404828239636555_n.jpg":"./poze/iti-049.jpg","./conferinta studenteasca/661455372_122183433128835195_3219292089669544052_n.jpg":"./poze/iti-050.jpg","./foto catedra/25.jpg":"./poze/iti-051.jpg","./conferinta studenteasca/662278514_122183431628835195_6730908318568141377_n.jpg":"./poze/iti-052.jpg","./conferinta studenteasca/663287335_122183432756835195_3427539381910939276_n.jpg":"./poze/iti-053.jpg","./conferinta studenteasca/662153967_122183432702835195_5616136783535396023_n.jpg":"./poze/iti-054.jpg","./conferinta studenteasca/660492675_122183432270835195_4857679598569907083_n.jpg":"./poze/iti-055.jpg","./conferinta studenteasca/662738273_122183432612835195_5770998185493750652_n.jpg":"./poze/iti-056.jpg","./conferinta studenteasca/662273398_122183432228835195_5367361987609750689_n.jpg":"./poze/iti-057.jpg","./conferinta studenteasca/659858955_122183432006835195_5464180748315198775_n.jpg":"./poze/iti-058.jpg","./conferinta studenteasca/661462521_122183432030835195_8932662311942151194_n.jpg":"./poze/iti-059.jpg","./conferinta studenteasca/663066913_122183431688835195_2660725726615438675_n.jpg":"./poze/iti-060.jpg","./conferinta studenteasca/660861794_122183433086835195_7338878719860271124_n.jpg":"./poze/iti-061.jpg","./conferinta studenteasca/662739282_122183433278835195_1377844151633004404_n.jpg":"./poze/iti-062.jpg","./fotografii/Premianti Olimpiada 2026(1).png":"./poze/iti-063.png","./foto catedra/37.jpg":"./poze/iti-064.jpg","./conferinta studenteasca/660861790_122183433170835195_1128201101862177648_n.jpg":"./poze/iti-065.jpg","./conferinta studenteasca/663359463_122183432846835195_8289795808014619622_n.jpg":"./poze/iti-066.jpg","./fotografii/Premianti Olimpiada 2026(2).png":"./poze/iti-067.png","./foto catedra/9.jpg":"./poze/iti-068.jpg","./conferinta studenteasca/660116883_122183432186835195_8480955920630373322_n.jpg":"./poze/iti-069.jpg","./conferinta studenteasca/660423109_122183432978835195_6607596287087822302_n.jpg":"./poze/iti-070.jpg","./foto catedra/23.jpg":"./poze/iti-071.jpg","./conferinta studenteasca/660293589_122183432348835195_4753061432511502022_n.jpg":"./poze/iti-072.jpg","./foto catedra/19.jpg":"./poze/iti-073.jpg","./conferinta studenteasca/663059045_122183433362835195_6799569795210793199_n.jpg":"./poze/iti-074.jpg","./ciclul2/studii_planuri_FFMTI_CII_TI_instruire_120_2021.pdf":"./iti-075.pdf","./conferinta studenteasca/660382151_122183432618835195_4614308924424115021_n.jpg":"./poze/iti-076.jpg","./foto catedra/32.jpg":"./poze/iti-077.jpg","./foto catedra/30.jpg":"./poze/iti-078.jpg","./foto catedra/33.jpg":"./poze/iti-079.jpg","./foto catedra/29.jpg":"./poze/iti-080.jpg","./cv/Braicov_CV_ITI.pdf":"./iti-081.pdf","./foto catedra/11.jpg":"./poze/iti-082.jpg","./conferinta studenteasca/661336933_122183431544835195_666864255730332770_n.jpg":"./poze/iti-083.jpg","./foto catedra/14.jpg":"./poze/iti-084.jpg","./foto catedra/39.jpg":"./poze/iti-085.jpg","./cv/CV_catedra_Chiriac Tatiana_aprilie 2026.pdf":"./iti-086.pdf","./cv/CV_Natalia Josu.pdf":"./iti-087.pdf","./cv/CV_Titchiev_2026.pdf":"./iti-088.pdf","./cv/CV Timuș Olga.pdf":"./iti-089.pdf","./foto catedra/6.jpg":"./poze/iti-090.jpg","./cv/CV_Gasnas_Ala 2026_Catedra.pdf":"./iti-091.pdf","./foto catedra/15.jpg":"./poze/iti-092.jpg","./fotografii/691086424_122187846866835195_5636344606166180109_n.jpg":"./poze/iti-093.jpg","./cv/Maria_Pavel_CV.pdf":"./iti-094.pdf","./cv/CV_Site_Veverita_Tatiana.pdf":"./iti-095.pdf","./cv/balmus N.pdf":"./iti-096.pdf","./fotografii/691756642_122187847046835195_738068486792359964_n.jpg":"./poze/iti-097.jpg","./cv/CV_Lilia_Mihălache.pdf":"./iti-098.pdf","./fotografii/690939018_122187846260835195_6464220155475713216_n.jpg":"./poze/iti-099.jpg","./fotografii/690991740_122187846266835195_8859208064983806444_n (1).jpg":"./poze/iti-100.jpg","./fotografii/690991740_122187846266835195_8859208064983806444_n.jpg":"./poze/iti-101.jpg","./fotografii/691281462_122187847040835195_313435381227594256_n.jpg":"./poze/iti-102.jpg","./fotografii/691177989_122187846404835195_3200363471032082713_n.jpg":"./poze/iti-103.jpg","./fotografii/691459892_122187846398835195_3383825390476410631_n.jpg":"./poze/iti-104.jpg","./fotografii/690872679_122187846818835195_6837228737749129618_n.jpg":"./poze/iti-105.jpg","./fotografii/Ion Dreglea.jpg":"./poze/iti-106.jpg","./fotografii/690872679_122187846710835195_2951055543936295510_n.jpg":"./poze/iti-107.jpg","./fotografii/691721306_122187846560835195_5563828475228656732_n.jpg":"./poze/iti-108.jpg","./fotografii/690956300_122187846716835195_5277775536552218721_n.jpg":"./poze/iti-109.jpg","./fotografii/689544669_122187846650835195_5916168475481066232_n.jpg":"./poze/iti-110.jpg","./fotografii/691104763_122187846566835195_4157130092951879711_n.jpg":"./poze/iti-111.jpg","./fotografii/690877606_122187846512835195_1342659967953407911_n.jpg":"./poze/iti-112.jpg","./fotografii/Angela Globa.jpg":"./poze/iti-113.jpg","./fotografii/Pleșca Alexandrina.png":"./poze/iti-114.png","./fotografii/Lilia Mihălache.png":"./poze/iti-115.png","./fotografii/Nicoleta Zugravu.png":"./poze/iti-116.png","./fotografii/Tatiana Veveriță.png":"./poze/iti-117.png","./fotografii/Tatiana Chiriac.png":"./poze/iti-118.png","./fotografii/Natalia Josu.png":"./poze/iti-119.png","./fotografii/Vasile Galben.png":"./poze/iti-120.png","./fotografii/Teodora Vascan.png":"./poze/iti-121.png","./fotografii/Nicolae Balmuș.png":"./poze/iti-122.png","./fotografii/Inga Tițchiev.png":"./poze/iti-123.png","./fotografii/Violeta Bogdanova.png":"./poze/iti-124.png","./fotografii/Pînzari Dumitru.png":"./poze/iti-125.png","./fotografii/Ion Martiniuc.png":"./poze/iti-126.png","./fotografii/Olesea Sîrghi.png":"./poze/iti-127.png","./fotografii/Ala Gașnaș.png":"./poze/iti-128.png","./fotografii/Iulian Marcov.png":"./poze/iti-129.png","./fotografii/Andrei Braicov.png":"./poze/iti-130.png","./fotografii/Maria Pavel.png":"./poze/iti-131.png","./fotografii/Olga Timuș.png":"./poze/iti-132.png","./foto catedra/40.jpg":"./poze/iti-133.jpg","./fotografii/Natalia Lupașco.png":"./poze/iti-134.png","./fotografii/Marina Bostan.png":"./poze/iti-135.png","./foto catedra/corespondent.jpg":"./poze/iti-136.jpg","./fotografii/Dorin Pavel.png":"./poze/iti-137.png","./foto catedra/catedra iti emblema.jpg":"./poze/iti-138.jpg","./conferinta studenteasca/659888749_122183431970835195_4341220101751847909_n.jpg":"./poze/iti-139.jpg","./foto catedra/LOGO CITI (1).svg":"./iti-140.svg","./foto catedra/emblema iti.jpg":"./poze/iti-141.jpg","./foto catedra/Logo FMTI (1).svg":"./iti-142.svg"}
function asset(v){if(/^\.?\/?(?:iti-\d+|braicov-upsc)\.(jpg|png)$/.test(v))return './poze/'+v.split('/').pop();return originalAsset(v)}
function originalAsset(v){try{return assets[decodeURIComponent(v)]||v}catch{return v}}
const url=v=>esc(/^(https:\/\/|\.\/(?![.]))/i.test(v)?asset(v):'#')
const pic=(v,t='')=>v?`<img loading="lazy" src="${url(v)}" alt="${esc(t)}">`:''
const brand=`<a class="brand" href="index.html"><img src="iti.svg" alt=""><span>ITI<small>Catedra Informatică<br>și Tehnologii Informaționale</small></span></a>`
let rows=[],timer
function toast(t){(modal.open?modal:document.body).appendChild(document.getElementById("toast"));clearTimeout(timer);$('#toast').textContent=t;timer=setTimeout(()=>$('#toast').textContent='',6500)}
async function check(q){let {error,data}=await q;if(error)throw error;return data}
async function loadRows(){let list=[];for(let i=0;;i+=500){let chunk=await check(db.from('iti_content').select('*').order('position').order('id').range(i,i+499));list.push(...chunk);if(chunk.length<500)break}rows=list}
const list=k=>rows.filter(r=>r.kind===k)
function show(html){modal.innerHTML='<button class="close" aria-label="Închide" type="button">×</button>'+html;modal.querySelector('.close').onclick=()=>modal.close();modal.showModal();modal.scrollTop=0}
modal.onclose=()=>{const t=document.getElementById("toast");if(t)document.body.appendChild(t);modal.replaceChildren()}
async function run(button,fn){if(button)button.disabled=true;try{await fn()}catch(e){toast(e.message==='Invalid login credentials'?'Adresa sau parola este incorectă.':e.message||'Conexiune indisponibilă. Încearcă din nou.')}finally{if(button)button.disabled=false}}





// Save only preset identifiers in content records.
const typefaces=new Map([['','Implicit'],['Arial','Arial'],['Georgia','Georgia'],['Times New Roman','Times New Roman'],['Verdana','Verdana'],['Trebuchet MS','Trebuchet MS'],['Courier New','Courier New']])
function fontStyle(record,key){
 const name=record.fonts?.[key]
 return name&&typefaces.has(name)?' style="font-family:'+name+', '+(['Georgia','Times New Roman'].includes(name)?'serif':name==='Courier New'?'monospace':'sans-serif')+'"':''
}
function portraitSource(photo){
 return asset(photo)==='./poze/iti-130.png'?'./poze/braicov-upsc.jpg':photo
}
function framing(c){
 const clamp=(n,min,max,defaultVal)=>Number.isFinite(n)?Math.min(max,Math.max(min,n)):defaultVal
 return {x:clamp(c?.x,0,100,50),y:clamp(c?.y,0,100,50),zoom:clamp(c?.zoom,1,4,1)}
}
function frameStyle(c){
 const {x,y,zoom}=framing(c)
 return 'object-position:'+x+'% '+y+'%;transform-origin:'+x+'% '+y+'%;transform:scale('+zoom+')'
}
function portrait(v){
 const image=pic(portraitSource(v.photo),v.name)
 return image&&v.crop?'<span class="portraitFrame">'+image.replace('<img ','<img style="'+frameStyle(v.crop)+'" ')+'</span>':image
}

// Only text and the explicitly supported styles cross the publishing boundary.
const sizes=['8','9','10','11','12','14','16','18','20','22','24','26','28','32','36','40','48','60','72'].map(n=>n+'pt')
function cleanOps(ops){
 if(!Array.isArray(ops))return []
 return ops.filter(op=>typeof op?.insert==='string').map(({insert,attributes:a})=>{
   const attributes={}
   if(a?.font&&typefaces.has(a.font))attributes.font=a.font
   if(sizes.includes(a?.size))attributes.size=a.size
   for(const k of ['bold','italic','underline','strike'])if(a?.[k]===true)attributes[k]=true
   for(const k of ['color','background'])if(typeof a?.[k]==='string'&&/^#[0-9a-f]{6}$/i.test(a[k]))attributes[k]=a[k]
   if(['center','right','justify'].includes(a?.align))attributes.align=a.align
   if([1,2,3].includes(a?.header))attributes.header=a.header
   if(['ordered','bullet'].includes(a?.list))attributes.list=a.list
   if(typeof a?.link==='string'&&/^https:\/\//i.test(a.link)&&url(a.link)!=='#')attributes.link=a.link
   if(typeof a?.table==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(a.table))attributes.table=a.table
   return {insert,attributes}
 })
}
function richText(v,key){
 const data=v.rich?.[key]
 if(!data)return ''
 const ops=cleanOps(data)
 const plain=ops.map(o=>o.insert).join('').trim()
 if(Array.isArray(v[key])?plain.split('\n').map(x=>x.trim()).filter(Boolean).join('\n')!==v[key].join('\n'):plain!==String(v[key]??'').trim())return ''
 let html='',line='',list='',tableRow=''
 const closeTable=()=>{if(tableRow){html+='</tr></tbody></table></div>';tableRow=''}}
 const closeList=()=>{if(list){html+='</'+list+'>';list=''}}
 for(const {insert,attributes:a} of ops){
   const style=[a.font&&'font-family:'+a.font,a.size&&'font-size:'+a.size,a.bold&&'font-weight:700',a.italic&&'font-style:italic',(a.underline||a.strike)&&'text-decoration:'+([a.underline?'underline':'',a.strike?'line-through':''].filter(Boolean).join(' ')),a.color&&'color:'+a.color,a.background&&'background-color:'+a.background].filter(Boolean).join(';')
   insert.split('\n').forEach((part,i)=>{
     if(i){
       if(a.table){
         closeList()
         if(!tableRow)html+='<div class="tableScroll"><table class="richTable"><tbody><tr>'
         else if(tableRow!==a.table)html+='</tr><tr>'
         tableRow=a.table
         html+='<td style="text-align:'+(a.align||'left')+'">'+(line||'<br>')+'</td>';line='';return
       }
       closeTable()
       const tag=a.list==='ordered'?'ol':a.list==='bullet'?'ul':'';
       if(tag!==list){closeList();if(tag){html+='<'+tag+'>';list=tag}}
       const block=tag?'li':a.header?'h'+a.header:'div';
       html+='<'+block+' style="text-align:'+(a.align||'left')+'">'+(line||'<br>')+'</'+block+'>';line=''
     }
     if(part){const span=style?'<span style="'+style+'">'+esc(part)+'</span>':esc(part);line+=a.link?'<a href="'+esc(a.link)+'" rel="noopener noreferrer">'+span+'</a>':span}
   })
 }
 closeList();closeTable()
 return html||line?'<div class="formatted"'+fontStyle(v,key)+'>'+html+line+'</div>':''
}
