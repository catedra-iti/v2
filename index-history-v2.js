
function contactData(s){
 const split=v=>String(v||'').split(/[;,\n]+/).map(x=>x.trim()).filter(Boolean)
 const email=!s.contactsEdited&&(!s.email||s.email.trim()==='catedra.iti.ust@gmail.com')?'iticatedra@gmail.com, catedra.iti@upsc.md':s.email
 return {...s,emails:split(email).flatMap(v=>v.split(/\s+/)).filter(Boolean),phones:split(s.phone)}
}
 const paths={
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7h.01',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 phone:'M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4c0 3-8 1-13-4S0 3 4 3Z',
 mail:'M2 5h20v14H2z M2 6l10 8 10-8',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
 fb:'M14 22v-9h3l.5-4H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2H7v4h3v9Z',
 school:'M2 8l10-6 10 6H2 M5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 cap:'M2 9l10-5 10 5-10 5Z M6 11v6q6 4 12 0v-6 M22 9v7',
 img:'M3 4h18v16H3Z M3 17l6-6 5 5 3-3 4 4 M17 9a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 chat:'M3 4h18v13H9l-6 4Z M8 9h8m-8 4h5',
 lock:'M5 10h14v11H5Z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3',
 up:'M12 21V3m-7 7 7-7 7 7',out:'M6 18 18 6M6 6h12v12'
 }
 const icon=k=>`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
function footerHTML(s){
 const v=contactData(s)
 const group=(k,links)=>links.length?`<div class="footGroup">${icon(k)}<div>${links.join('')}</div></div>`:''
 const external=(k,href,label)=>`<a href="${href}" target="_blank" rel="noopener">${icon(k)}<span>${esc(label)}</span></a>`
 return `<footer class="itiFoot" id="subsol"><div class="wrap">
 <div class="footCols">
 <section class="footIdentity"><img src="footer-engraving.svg" alt="Clădirea Universității Pedagogice de Stat Ion Creangă" loading="lazy"><h3>Catedra ITI</h3></section>
 <section><h3>Contact</h3>
 ${v.address?external('pin','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.address),v.address):''}
 ${group('phone',v.phones.map(p=>`<a href="tel:${p.replace(/[^\d+]/g,'')}">${esc(p)}</a>`))}
 ${group('mail',v.emails.map(e=>`<a href="mailto:${esc(e)}">${esc(e)}</a>`))}
 </section>
 <section><h3>Universitate</h3>
 ${external('school','https://upsc.md/','UPSC „Ion Creangă”')}
 ${external('book','https://upsc.md/organizare/facultatea-fizica-matematica-ti/','Facultatea de Fizică, Matematică și Tehnologii Informaționale')}
 <a href="?view=despre">${icon('info')}Despre catedră</a></section>
 <section><h3>Resurse</h3>
 <a href="?view=studenti">${icon('cap')}Studenți</a>
 <a href="?view=media">${icon('img')}Galerie foto și video</a>
 <a href="?view=contact">${icon('chat')}Contact</a>
 ${v.url&&url(v.url)!=='#'?external('fb',url(v.url),'Facebook'):''}</section></div>
 </div><div class="footBase"><a href="admin.html">${icon('lock')}Administrare</a><a href="#app" id="footerTop">Sus ↑</a></div></footer><button type="button" id="goTop" aria-label="Înapoi sus" title="Înapoi sus">${icon('up')}</button>`
}
function contactBlock(s){
 const v=contactData(s)
 const row=(key,label,html)=>html?'<div class="detail">'+icon(key)+'<div><b>'+label+'</b>'+html+'</div></div>':''
 const anchor=(href,label,external=false)=>'<a href="'+href+'"'+(external?' target="_blank" rel="noopener"':'')+'>'+esc(label)+'</a>'
 return row('pin','UPSC · Blocul 7',v.address?'<span>'+esc(v.address)+'</span>'+anchor('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.address),'Deschide în Google Maps ↗',true):'')+
 row('phone','Telefon',v.phones.map(p=>anchor('tel:'+p.replace(/[^0-9+]/g,''),p)).join(''))+
 row('mail','E-mail',v.emails.map(e=>anchor('mailto:'+esc(e),e)).join(''))+
 row('clock','Program',v.hours?(richText(v,'hours')||content(v.hours,fontStyle(v,'hours'))):'')+
 row('fb','Rețele sociale',v.url&&url(v.url)!=='#'?anchor(url(v.url),'Facebook ↗',true):'')
}
function partnerList(){
 const partners=[
 [/kaunas/i,'https://en.ktu.edu/'],[/stockholm/i,'https://www.kth.se/en'],[/hasselt/i,'https://www.uhasselt.be/en'],[/aveiro/i,'https://www.ua.pt/'],[/lisabona/i,'https://www.unl.pt/en/'],[/timsoft/i,''],[/cracovia/i,'https://www.uken.krakow.pl/'],[/craiova/i,'https://www.ucv.ro/'],[/genova/i,'https://unige.it/']]
 const names=list('about').find(r=>r.values.title==='Parteneri')?.values.text||''
 return '<div class="partnerBand"><div class="partnerWindow"><div class="partners">'+names.split(/\n| · /).map(n=>n.trim()).filter(Boolean).map(name=>{
 const i=partners.findIndex(([pattern])=>pattern.test(name))
 const href=partners[i]?.[1]
 const logo=href?'<img src="partner-'+i+([0,8].includes(i)?'.svg':'.png')+'" alt="">':i===5?'<b>TimSoft</b>':icon('school')
 const inside='<span class="mark m'+i+'">'+logo+'</span><span>'+esc(name)+'</span>'
 return href?'<a href="'+href+'" target="_blank" rel="noopener">'+inside+'</a>':'<div>'+inside+'</div>'
 }).join('')+'</div></div></div>'
}

const nav={home:'Acasă',despre:'Catedra',profesori:'Profesori',studenti:'Studenți',media:'Media',noutati:'Noutăți',tendinte:'Istoric',contact:'Contact'}
let query,page
const a=(k,t)=>`<a href="${k==='home'?'./':'?view='+k}" ${k===page?'aria-current="page"':''}>${esc(t||nav[k])}</a>`
const content=(v,style="")=>`<p class="text"${style}>${esc(v)}</p>`,link=(v,t)=>v?`<a class="link" href="${url(v)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`:''
const block=(k,f)=>list(k).map(({values:v,id})=>f(v,encodeURIComponent(id))).join('')
const title=t=>`<h2>${esc(t)}</h2>`
const grid=(k,f)=>`<div class="grid">${block(k,f)}</div>`
const news=(v,id)=>`<article class="newsCard">${pic(v.photo)}<time>${esc(v.displayDate||v.dateIso)}</time><h3><a class="newsCardLink" href="?view=noutati&article=${id}">${esc(v.title)}</a></h3>${(richText(v,'excerpt')||content(v.excerpt,fontStyle(v,'excerpt')))}</article>`
function olympiad(v){
 const formatted=richText(v,'text')
 if(formatted)return '<article><time>'+esc(v.date)+'</time><h3>'+esc(v.title)+'</h3>'+formatted+'</article>'
 const parts=v.text.split(/Anul (?:I|II–IV):/),intro=parts.shift()
 return '<article'+fontStyle(v,'text')+'><time>'+esc(v.date)+'</time><h3>'+esc(v.title)+'</h3>'+intro.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>l.startsWith('•')?`<div>${esc(l)}</div>`:l.endsWith(':')?`<h3>${esc(l)}</h3>`:content(l)).join('')+parts.map((p,i)=>`<table><caption>${i?'Anii II–IV':'Anul I'}</caption>${p.split('\n').filter(l=>l.trim()).map(l=>{let [n,r]=l.trim().replace(/^- /,'').split(' – ');return `<tr><th>${esc(r?.replace(/[.;]$/,''))}</th><td>${esc(n)}</td></tr>`}).join('')}</table>`).join('')+'</article>'
}
const titleForPage=k=>'<h1>'+esc(k==='tendinte'?'Istoricul catedrei':k==='profesori'?'Cadre didactice':nav[k])+'</h1>'
function academicProfile(t){
 const info=(key,label,value)=>value?`<div class="academicRow">${icon(key)}<div><b>${label}</b>${value}</div></div>`:''
 const section=(label,items,key)=>items?.length?`<section><h3>${label}</h3>${richText(t,key)||items.map(item=>content(item,fontStyle(t,key))).join('')}</section>`:''
 return `<article class="profile academic">
 <div class="identity">${portrait(t)}${link(t.cv,'Deschide CV')}</div>
 <div class="academicBody"><h1>${esc(t.name)}</h1><strong>${esc(t.role)}</strong>
 ${t.bio?(richText(t,'bio')||content(t.bio,fontStyle(t,'bio'))):''}
 ${info('cap','Domeniu',esc(t.field))}
 ${info('book','Discipline',t.subjects?richText(t,'subjects')||'<span'+fontStyle(t,'subjects')+'>'+esc(String(t.subjects).trim().replace(/^Discipline\s*:\s*/i,''))+'</span>':'')}
 ${info('pin','Adresă',esc(t.office))}
 ${info('clock','Program',esc(t.officeHours))}
 ${info('mail','E-mail',t.email?`<a href="mailto:${esc(t.email)}">${esc(t.email)}</a>`:'')}
 ${t.researchTags?.length?`<section><h3>Interese de cercetare</h3>${richText(t,"researchTags")||t.researchTags.map(x=>'<span class="topic"'+fontStyle(t,'researchTags')+'>'+esc(x)+'</span>').join('')}</section>`:''}
 ${section('Realizări',t.achievements,'achievements')}${section('Publicații',t.publications,'publications')}</div></article>`
}
function gallery(){
 const categories=[...new Set(list('media').map(r=>r.values.category).filter(Boolean))]
 return `<div class="galleryTools">${search()}<select id="album" aria-label="Album foto"><option value="">Toate albumele</option>${categories.map(c=>'<option>'+esc(c)+'</option>').join('')}</select><output id="totalPhotos"></output></div>
 <div class="photos">${block('media',(v,id)=>v.photo?`<article data-album="${esc(v.category)}"><button class="photoTile" data-image="${id}">${pic(v.photo,v.title)}<span>${esc(v.title||v.category)}</span></button></article>`:'')}</div>`
}
function setupGallery(signal){
 const tiles=[...document.querySelectorAll('.photos article')]
 const filter=()=>{
   const album=$('#album').value,term=$('#search').value.toLowerCase().trim()
   let n=0
   for(const tile of tiles){
     tile.hidden=!!(album&&tile.dataset.album!==album)||!(tile.textContent+' '+tile.dataset.album).toLowerCase().includes(term)
     if(!tile.hidden)n++
   }
   $('#totalPhotos').textContent=n===1?'1 fotografie':n+' fotografii'
 }
 $('#search').oninput=$('#album').onchange=filter
 filter()
 $('.photos').onclick=e=>{
   const hit=e.target.closest('[data-image]')
   if(!hit)return
   const items=tiles.filter(x=>!x.hidden).map(x=>x.querySelector('button'))
   let i=items.indexOf(hit)
   show('<div class="viewer"><img alt=""><div><button aria-label="Fotografia precedentă">‹</button><span aria-live="polite"></span><button aria-label="Fotografia următoare">›</button></div></div>')
   const view=$('.viewer'),img=view.querySelector('img')
   function step(d){
     i=(i+d+items.length)%items.length
     const item=items[i]
     img.src=item.querySelector('img').src
     img.alt=item.textContent
     view.querySelector('span').textContent=(i+1)+' / '+items.length+' · '+item.textContent
   }
   step(0)
   const [prev,next]=view.querySelectorAll('button')
   prev.onclick=()=>step(-1);next.onclick=()=>step(1)
   let x
   img.ontouchstart=e=>{x=e.touches[0].clientX}
   img.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>48)step(d<0?1:-1)}
   modal.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}
   modal.addEventListener('close',()=>{modal.onkeydown=null},{once:true,signal})
 }
}
function body(s){
 const t=rows.find(r=>r.kind==='people'&&r.id===query.get('id'))?.values
 const n=rows.find(r=>r.kind==='news'&&r.id===query.get('article'))?.values
 switch(page){
 case 'profesor':return t?academicProfile(t):'Profil indisponibil'
 case 'profesori':return '<div class="staffSearch">'+icon('search')+search().replace('Caută în această secțiune…','Caută după nume')+'</div>'+grid('people',(v,id)=>`<article class="person"><a class="portrait" href="?view=profesor&id=${id}">${portrait(v)}</a><h3>${a('profesor&id='+id,v.name)}</h3>${content(v.role)}${v.email?`<a class="staffEmail" href="mailto:${esc(v.email)}">${icon("mail")}${esc(v.email)}</a>`:""}</article>`)
 case 'despre':return department(s)
 case 'tendinte':return `<div class="historyAcademic"><div class="historyTimeline">${block('history',v=>`<article><time>${esc(v.year)}</time><div><h3>${esc(v.title)}</h3>${richText(v,'text')||content(v.text,fontStyle(v,'text'))}</div></article>`)}</div><aside class="historyAside"><svg width="420" height="300" viewBox="0 0 420 300" fill="none" stroke="#163b60" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><defs><pattern id="historyHatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#163b60" stroke-width=".6"/></pattern></defs><path d="M112 20H300L365 60V168L300 185H112Z" fill="url(#historyHatch)"/><rect x="104" y="20" width="205" height="164" rx="15" fill="white"/><rect x="119" y="35" width="175" height="132" rx="12" fill="#163b60"/><path d="M140 65l14 12-14 12m22 0h18" stroke="white" stroke-width="3"/><path d="M89 184h245l45 25-48 39H89Z" fill="url(#historyHatch)"/><rect x="89" y="184" width="245" height="54" rx="5" fill="white"/><rect x="113" y="196" width="85" height="24" rx="2"/><rect x="215" y="196" width="85" height="24" rx="2"/><path d="M113 207h85m17 0h85M85 240h248l-28 43H32Z" fill="white"/>${Array.from({length:4},(_,row)=>Array.from({length:13},(_,col)=>'<rect x="'+(76-row*8+col*17)+'" y="'+(244+row*8)+'" width="13" height="6" rx="1"/>').join('')).join('')}<path d="M12 155l65-12 20 9-4 22-80 8zM12 184l76-10 9 8-4 22-80 8zM12 214l76-10 9 8-4 22-80 8z" fill="url(#historyHatch)"/></svg><p>De la primele laboratoare de calcul la educația digitală contemporană.</p></aside></div><section class="historyResearch"><h2>Repere documentate</h2><article><h3>1985–1986 · Începuturile</h3><p>La 15 octombrie 1985 a fost constituită catedra de profil la Institutul Pedagogic din Tiraspol. Iulian Marcov a coordonat activitatea până în aprilie 2005. În decembrie 1985 exista deja un laborator de calcul, iar în 1986 au fost amenajate două săli și organizată o conferință de informatică.</p></article><article><h3>1992 · Un nou început la Chișinău</h3><p>După evacuarea universității, colectivul a reconstruit infrastructura didactică și a reluat activitatea sub denumirea Informatică și Tehnologii Informaționale.</p></article><article><h3>2005–2010 · Continuitate academică</h3><p>Andrei Braicov a condus catedra și, între 2006 și 2010, revista de profil Delta.</p></article><article><h3>2023 · Performanță studențească</h3><p>Ediția a XIII-a a Olimpiadei Interuniversitare la Informatică a promovat programarea și identificarea tinerelor talente.</p></article><article><h3>2025 · Patru decenii de activitate</h3><p>Lucrările conferinței STEAM 2025 consemnează contribuțiile catedrei la educație, cercetare și dezvoltarea competențelor digitale.</p></article><h3>Surse documentare</h3><p><a href="https://usteam.md/catedre/catedra-informatica-si-tehnologii-informationale/">Istoria catedrei – FMTI</a> · <a href="https://dir.upsc.md/handle/123456789/8167/STEAM_2025_Proceedings_compressed.pdf">Lucrările STEAM 2025</a> · <a href="https://upsc.md/2023/05/25/olimpiada-interuniversitara-la-informatica-editia-a-xiii-a/">Olimpiada 2023 – UPSC</a></p></section>`
 case 'studenti':return studentAcademic()
 case 'media':return title('Materiale video și resurse')+block('videos',v=>link(v.url,v.title))+title('Galerie foto')+gallery()
 case 'noutati':return (n?`<h1>${esc(n.title)}</h1><time>${esc(n.displayDate||n.dateIso)}</time>${(richText(n,'content')||content(n.content,fontStyle(n,'content')))}${newsAttachments(n)}<div class="grid">${[...new Set([n.photo,...n.photos||[]])].filter(Boolean).map(u=>`<a href="${url(u)}">${pic(u)}</a>`).join('')}</div>`:'')+title('Arhiva noutăților')+search()+grid('news',news)
 case 'contact':return `<div class="academicReach"><section><h2>Date de contact</h2>${contactBlock(s)}</section><form id="contact"><label hidden aria-hidden="true">Website<input tabindex="-1" id="fax-site" autocomplete="off"></label><h2>Scrie catedrei</h2><div class="contactFields"><label>Nume și prenume<input autocomplete="name" placeholder="Nume și prenume" name="name" required maxlength="120"></label><label>E-mail<input type="email" autocomplete="email" placeholder="nume@exemplu.md" name="email" required maxlength="254"></label></div><label>Subiect<input name="subject" required maxlength="150"></label><label>Mesaj<textarea placeholder="Cu ce te putem ajuta?" name="message" required maxlength="4000"></textarea></label><div class="contactSend"><button type="submit">${icon("mail")} Trimite mesajul</button><svg width="260" height="54" viewBox="0 0 260 54" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path stroke-dasharray="3 5" d="M2 48Q35 20 65 39T120 35Q145 4 126 12T145 44Q180 55 218 29"/><path d="M211 19L258 2 235 38 227 26 218 34 219 24Z M219 24L258 2 227 26"/></svg></div><p role="status"></p></form></div>`
 default:return `<section class="hero">${pic(s.photo,'Colectivul catedrei ITI').replace('loading="lazy"','fetchpriority="high"')}<div>${esc(s.faculty)}<h1>${esc(s.title)}</h1>${a('despre','Despre catedră »')}</div></section><div class="board"><section>${title('Evenimente')}<div class="grid">${list('news').slice(0,3).map(r=>news(r.values,r.id)).join('')}</div>${a('noutati','Toate noutățile »')}</section><section>${title('Anunțuri')}${list('students').slice(0,1).map(r=>a('studenti',r.values.title)).join('')}${a('studenti','Planuri de studii')}${a('profesori','Cadre didactice')}${link(s.file,'Buletin informativ')}</section></div>${title('Partenerii catedrei')}${partnerList()}${title('Catedra ITI în cifre')}<div class="facts">${block('stats',v=>`<div><strong>${esc(v.value)}</strong>${esc(v.title)}</div>`)}</div>`
 }
}
const search=()=>'<input type="search" id="search" aria-label="Caută" placeholder="Caută în această secțiune…">'
const defaultTitle=document.title
const description=$('meta[name="description"]'),defaultDescription=description.content
function updateMetadata(){
 document.title=defaultTitle
 description.content=defaultDescription
 $('link[rel="canonical"]')?.remove()
 $('meta[name="robots"]')?.remove()
 const root='https://catedra-iti.github.io/v2/'
 const labels={"despre":"Despre catedră","profesori":"Profesori","studenti":"Studenți și programe de studii","media":"Galerie foto și video","noutati":"Noutăți","tendinte":"Istoricul catedrei","contact":"Contact"}
 const profile=page==='profesor', article=page==='noutati'&&query.has('article')
 const key=profile?'id':'article'
 const item=(profile||article)&&rows.find(r=>r.kind===(profile?'people':'news')&&r.id===query.get(key))
 const v=item?.values
 const label=profile?v?.name:article?v?.title:labels[page]
 if(label){
   document.title=label+' | Catedra ITI UPSC'
   const summary=profile?v.role:article?v.excerpt:({despre:'Misiunea și activitatea catedrei',profesori:'Cadre didactice, profiluri academice și domenii de cercetare',studenti:'Programe, planuri de studii și activități studențești',media:'Fotografii și resurse video',noutati:'Evenimente, anunțuri și știri',tendinte:'Istoricul și dezvoltarea catedrei',contact:'Adresă, telefoane, e-mail și program de lucru'})[page]
   document.querySelector('meta[name="description"]').content=(String(summary||label).replace(/<[^>]*>/g,' ').trim().slice(0,125)+' | Catedra ITI, UPSC „Ion Creangă”, Chișinău')
 }
 if((profile||article)&&!item){
   const robots=document.createElement('meta')
   robots.name='robots';robots.content='noindex';document.head.append(robots)
   return
 }
 const canonical=document.createElement('link')
 canonical.rel='canonical'
 canonical.href=root+(label?'?view='+page+(item?'&'+key+'='+encodeURIComponent(item.id):''):'')
 document.head.append(canonical)
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
function revealSections(signal){
 if(!('IntersectionObserver' in window)||reducedMotion.matches)return
 const observer=new IntersectionObserver(entries=>{
   let order=0
   for(const {target,isIntersecting} of entries){
     if(!isIntersecting)continue
     observer.unobserve(target)
     if(reducedMotion.matches)continue
     const effect=target.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],
       {duration:460,delay:Math.min(order++,4)*65,easing:'cubic-bezier(.22,.7,.25,1)',fill:'backwards'})
     target.addEventListener('focusin',()=>effect.finish(),{once:true})
   }
 },{rootMargin:'0px 0px -12px'})
 signal.addEventListener('abort',()=>observer.disconnect())
 document.querySelectorAll('main article,.facts>div,main details,main .profile,main .columns>section,.board section:last-child,.footCols>section').forEach(el=>observer.observe(el))
}
let activeView,offline=false
function render(){
 activeView?.abort()
 activeView=new AbortController()
 const {signal}=activeView
 query=new URLSearchParams(location.search)
 page=query.get('view')||'home'
 if(modal.open)modal.close()
 updateMetadata()
 const s=list('settings')[0].values,links=Object.keys(nav).map(k=>a(k)).join('')
 if(!$('#primary')) app.innerHTML=`<header><div class="utility"><div class="wrap"><a href="https://upsc.md/">UPSC</a><a href="https://upsc.md/organizare/facultatea-fizica-matematica-ti/">Facultatea FMTI</a><a href="http://orar.upsc.md/">Orar</a><a href="https://simu.upsc.md/">SIMU</a><a href="https://moodle.upsc.md/">Moodle</a></div></div><div class="wrap top">${brand.replace('href="index.html"','href="./"')}<button id="toggle" aria-label="Deschide meniul" aria-haspopup="dialog" aria-expanded="false" aria-controls="drawer"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><nav id="primary">${links}</nav></div></header><main class="wrap" tabindex="-1"></main>`
 const main=$('main')
 const parent=page==='profesor'?'profesori':page==='noutati'&&query.has('article')?'noutati':'home'
 const backLink='<button type="button" class="goBack"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>Înapoi</button>'
 main.innerHTML=`${offline?'<p>Versiune locală. Conexiunea cu Supabase nu este disponibilă.</p>':''}${page==='home'?' ':`<div class="trail">${backLink}<span>${a('home','Prima pagină')} » ${esc(nav[page]||'Profil academic')}</span></div>${page==='profesor'?'':titleForPage(page)}`}${body(s)}`
 if($('.goBack'))$('.goBack').onclick=()=>{
   if(history.state?.itiPrevious)history.back()
   else{
     const target=parent==='home'?'./':'?view='+parent
     if(location.protocol==='file:'){location.href=parent==='home'?'index.html':target;return}
     history.replaceState(null,'',target)
     navigate()
   }
 }
 main.classList.toggle('academicStudents',page==='studenti')
 main.classList.toggle('academicContact',page==='contact')
 if(page==='studenti'){
   const tabs=[...main.querySelectorAll('.studyTabs button')]
   const activate=tab=>{tabs.forEach(b=>{const selected=b===tab;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;main.querySelector('#'+b.getAttribute('aria-controls')).hidden=!selected})}
   tabs.forEach((b,i)=>{b.onclick=()=>activate(b);b.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];activate(next);next.focus()}}})
   if(query.get('tab')==='plans')activate(tabs[1])
 }
 main.removeAttribute('aria-busy')
 if(!$('footer')){
   app.insertAdjacentHTML('beforeend',footerHTML(s))
   $('#footerTop').onclick=e=>{e.preventDefault();$('#goTop').click()}
   $('#goTop').onclick=()=>{
     window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'})
     $('header .brand').focus({preventScroll:true})
   }
 }
 const active=page==='profesor'?'profesori':page
 for(const link of app.querySelectorAll('nav a,footer a[href^="?"]')){
   const route=new URL(link.href).searchParams.get('view')||'home'
   if(route===active)link.setAttribute('aria-current','page')
   else link.removeAttribute('aria-current')
 }
 const primary=$('#primary')
 if(!primary.querySelector('.upscMenu')){
   const menu=document.createElement('details')
   menu.className='upscMenu'
   menu.innerHTML='<summary>UPSC</summary><div class="upscLinks">'+$('.utility .wrap').innerHTML+'</div>'
   primary.append(menu)
 }
 $('#primary').classList.remove('open')
 $('#toggle').setAttribute('aria-expanded','false')
 revealSections(signal)
 setupPartners(signal)
 if($('#drawer')?.open)$('#drawer').close()
 if($('#search'))$('#search').oninput=e=>document.querySelectorAll('main article').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(e.target.value.toLowerCase()))
 if($('#contact'))$('#contact').onsubmit=e=>{e.preventDefault();let f=e.target;if(f.querySelector("#fax-site").value)return;run(e.submitter,async()=>{if(Date.now()-Number(sessionStorage.getItem("iti-sent")||0)<30000)throw Error("Așteaptă 30 de secunde înainte de a trimite alt mesaj.");const data=Object.fromEntries(new FormData(f));data.message='Subiect: '+data.subject+'\n\n'+data.message;delete data.subject;if(data.message.length>4000)throw Error('Mesajul și subiectul trebuie să aibă împreună cel mult 4000 de caractere.');await check(db.from('iti_messages').insert(data));sessionStorage.setItem("iti-sent",String(Date.now()));f.reset();f.querySelector('p').textContent='Mesajul a fost trimis catedrei.'})}
 if($('.hero img')){
   const photos=[...new Set([s.photo,...list('media').filter(r=>r.values.category==='Catedra ITI').map(r=>r.values.photo)].filter(Boolean))]
   const image=$('.hero img')
   let index=0
   const showSlide=step=>{
     index=(index+step+photos.length)%photos.length
     const current=index
     const incoming=new Image()
     incoming.onload=()=>{
       if(signal.aborted||current!==index)return
       if(!reducedMotion.matches && image.naturalWidth){
         const old=image.cloneNode()
         old.alt=''
         old.removeAttribute('fetchpriority')
         old.className='outgoing'
         image.after(old)
         old.animate([{opacity:1},{opacity:0}],{duration:520,easing:'ease-in-out'}).onfinish=()=>old.remove()
       }
       image.alt='Catedra ITI – fotografia '+(index+1)
       image.src=incoming.src
     }
     incoming.src=asset(photos[index])
   }
   if(image && photos.length>1){
     const hero=$('.hero')
     let timer
     function schedule(){
       clearTimeout(timer)
       if(!document.hidden&&!signal.aborted&&!hero.matches(':focus-within')&&!reducedMotion.matches)
         timer=setTimeout(()=>{showSlide(1);schedule()},5000)
     }
     for(const event of ['focusin','focusout'])hero.addEventListener(event,()=>queueMicrotask(schedule),{signal})
     reducedMotion.addEventListener('change',schedule,{signal})
     document.addEventListener('visibilitychange',schedule,{signal})
     signal.addEventListener('abort',()=>clearTimeout(timer))
     schedule()
   }
 }
 if(page==='media')setupGallery(signal)
 if(page==='despre')bindDepartment()
}
function navigate(){
 render()
 window.scrollTo(0,0)
 $('main').focus({preventScroll:true})
}
function setupPartners(signal){
 const list=$('.partners')
 if(!list)return
 const rail=list.parentElement,band=rail.parentElement
 if(!list.children.length){band.hidden=true;return}
 rail.tabIndex=0
 rail.setAttribute('aria-label','Partenerii catedrei')
 const copy=list.cloneNode(true)
 copy.setAttribute('aria-hidden','true')
 copy.querySelectorAll('a').forEach(item=>item.tabIndex=-1)
 rail.append(copy)
 let width,offset=0,last=0,frame,paused=reducedMotion.matches,hover=false,visible=false
 function size(){
   width=list.offsetWidth
   copy.hidden=width<=rail.clientWidth
   schedule()
 }
 function draw(now){
   offset=(offset+Math.min(now-last,60)*.032)%width
   last=now
   rail.scrollLeft=offset
   frame=requestAnimationFrame(draw)
 }
 function schedule(){
   cancelAnimationFrame(frame)
   if(!visible||copy.hidden||paused||hover||rail===document.activeElement||list.contains(document.activeElement))return
   last=performance.now()
   offset=rail.scrollLeft
   frame=requestAnimationFrame(draw)
 }
 const resize=new ResizeObserver(size)
 resize.observe(rail)
 resize.observe(list)
 const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()})
 watch.observe(rail)
 rail.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;schedule()}}
 rail.onpointerleave=()=>{hover=false;schedule()}
 rail.ontouchstart=()=>{paused=true;schedule()}
 rail.onfocusin=schedule
 rail.onfocusout=()=>{if(!signal.aborted)queueMicrotask(()=>{if(!signal.aborted)schedule()})}
 rail.ontouchend=()=>{paused=reducedMotion.matches;schedule()}
 rail.ontouchcancel=rail.ontouchend
 reducedMotion.addEventListener('change',()=>{paused=reducedMotion.matches;schedule()},{signal})
 signal.addEventListener('abort',()=>{visible=false;watch.disconnect();resize.disconnect();cancelAnimationFrame(frame)})
}
function setupHeader(){
 const top=$('header'),toggle=$('#toggle'),drawer=document.createElement('dialog')
 const primary=$('#primary'), bar=top.querySelector('.top')
 bar.querySelector('.brand span').innerHTML='Catedra de Informatică și<br>Tehnologii Informaționale'
 const tools=document.createElement('div')
 tools.className='academicTools'
 tools.innerHTML='<a href="https://upsc.md/">↗ UPSC</a><a href="https://upsc.md/organizare/facultatea-fizica-matematica-ti/">↗ FMTI</a><button type="button" class="academicSearch">⌕ Caută</button>'
 bar.insertBefore(tools,toggle)
 const openSearch=setupSiteSearch()
 tools.querySelector('button').onclick=openSearch
 tools.querySelector('button').setAttribute('aria-haspopup','dialog')
 const mobileSearch=document.createElement('button')
 mobileSearch.type='button';mobileSearch.className='mobileSiteSearch';mobileSearch.setAttribute('aria-label','Caută pe site');mobileSearch.textContent='⌕'
 mobileSearch.onclick=openSearch
 bar.insertBefore(mobileSearch,toggle)
 const order=['home','despre','profesori','studenti','noutati','media','contact','tendinte']
 for(const key of order){const item=[...primary.querySelectorAll(':scope > a')].find(a=>(new URL(a.href).searchParams.get('view')||'home')===key);if(item)primary.append(item)}

 drawer.id='drawer'
 drawer.setAttribute('aria-label','Meniul principal')
 drawer.innerHTML='<div class="drawerHead"><a class="brand" href="./"><img src="iti.svg" alt=""><span>ITI<small>Catedra Informatică<br>și Tehnologii Informaționale</small></span></a><button aria-label="Închide meniul" autofocus>×</button></div><nav aria-label="Navigare mobilă"></nav><div class="drawerUtils"></div>'
 app.append(drawer)
 const sync=()=>{if(scrollY>110)top.classList.add('compact');else if(scrollY<25)top.classList.remove('compact')}
 sync()
 window.addEventListener('scroll',sync,{passive:true})
 toggle.onclick=()=>{
   drawer.querySelector('nav').innerHTML=$('#primary').innerHTML
   drawer.querySelector('.upscMenu')?.remove()
   drawer.querySelector('.drawerUtils').innerHTML='<h3>UPSC</h3>'+$('.utility .wrap').innerHTML
   toggle.setAttribute('aria-expanded','true')
   drawer.showModal()
   drawer.scrollTop=0
 }
 drawer.onclick=e=>{if(e.target.closest('button')||e.clientX<drawer.getBoundingClientRect().left)drawer.close()}
 drawer.onclose=()=>toggle.setAttribute('aria-expanded','false')
 matchMedia('(min-width:1021px)').addEventListener('change',e=>{if(e.matches)drawer.close()})
}
function start(){
 render()
 setupHeader()
 if(!/^https?:$/.test(location.protocol))return
 const base=new URL('./',location.href)
 app.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
   const link=event.target.closest('a[href]')
   if(!link||link.target||link.hasAttribute('download'))return
   const dest=new URL(link.href)
   if(dest.origin!==base.origin||dest.pathname!==base.pathname||dest.hash)return
   const view=dest.searchParams.get('view')||'home'
   if(view!=='profesor'&&!Object.hasOwn(nav,view))return
   event.preventDefault()
   if(dest.href!==location.href)history.pushState({itiPrevious:true},'',dest)
   navigate()
 })
 window.addEventListener('popstate',navigate)
}
loadRows().catch(()=>{rows=window.INITIAL;offline=true}).then(start)



function department(s){
 const themes=['Toate','Prezentare','Studii','Cercetare','Colaborări']
 const group=t=>/partener|proiect/i.test(t)?4:/disciplin|laborator|specialit|curricul/i.test(t)?2:/cercet|petri|didactica|algebr/i.test(t)?3:1
 const topics=list('about')
 return `<section class="deptIntro">
 <div><small>FACULTATEA FMTI · UPSC</small>
 <h2>Informatică și Tehnologii Informaționale</h2>
 <p>La catedră, studenții învață să programeze, să proiecteze aplicații web și să predea informatica. În laboratoare, teoria se îmbină cu exerciții practice, de la construirea algoritmilor până la dezvoltarea de resurse digitale pentru lecții.</p>
 <div class="deptLinks">${a('profesori','Echipa catedrei')}${a('studenti','Programe de studii')}${a('contact','Contact')}</div></div>
 <a href="?view=media" class="deptPhoto">${pic(s.photo,'Colectivul catedrei ITI')}<span>Deschide galeria →</span></a></section>
 <div class="deptNotes">
 <section>${icon('clock')}<h3>15 octombrie 1985</h3><p>Catedra s-a constituit la Facultatea de Fizică și Matematică a Institutului Pedagogic din Tiraspol. În 1992, colectivul și-a continuat activitatea la Chișinău.</p>${a('tendinte','Repere istorice →')}</section>
 <section>${icon('book')}<h3>Ce cercetăm</h3><p>Cum pot fi descrise procesele care au loc simultan? Cum se dezvoltă competențele digitale ale viitorilor profesori? Aceste întrebări leagă modelarea matematică de didactica informaticii.</p>${link('https://dir.upsc.md/handle/123456789/8231/Conf-STEAM-UPSC-2025-p92-108.pdf','Studiul UPSC din 2025 (PDF)')}</section>
 <section>${icon('cap')}<h3>Proiecte și mobilități</h3><p>Prin proiecte precum Tempus WETEN și Erasmus+ TEACH ME, catedra a colaborat cu universități din alte țări pentru modernizarea cursurilor și schimbul de experiență didactică.</p>${s.file?link(s.file,'Buletin informativ'):a('noutati','Noutăți →')}</section>
 </div>
 <section class="explore"><div class="exploreTitle"><h2>Descoperă catedra</h2><input type="search" aria-label="Caută în informațiile catedrei" placeholder="Caută discipline, proiecte, persoane…"></div>
 <div class="themes">${themes.map((t,i)=>'<button type="button" data-group="'+i+'" aria-pressed="'+(!i)+'">'+t+'</button>').join('')}</div>
 <div class="exploreTools"><output aria-live="polite"></output><button type="button">Deschide toate</button></div>
 ${topics.map(({values:v})=>'<details data-theme="'+group(v.title)+'"><summary>'+esc(v.title)+'</summary>'+(richText(v,'text')||content(v.text,fontStyle(v,'text')))+'</details>').join('')}
 </section>`
}
function bindDepartment(){
 const panel=$('.explore'),search=panel.querySelector('input'),toggle=panel.querySelector('.exploreTools button')
 const items=[...panel.querySelectorAll('details')],tabs=[...panel.querySelectorAll('[data-group]')]
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 let active='0'
 function update(){
   const visible=items.filter(d=>!d.hidden)
   panel.querySelector('output').textContent=visible.length?(visible.length===1?'1 secțiune':visible.length+' secțiuni'):'Niciun rezultat. Încearcă alt cuvânt sau alege „Toate”.'
   toggle.hidden=!visible.length
   toggle.textContent=visible.every(d=>d.open)?'Închide toate':'Deschide toate'
 }
 function filter(){
   const term=norm(search.value)
   tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===active)))
   for(const d of items){
     d.hidden=(active!=='0'&&active!==d.dataset.theme)||!norm(d.textContent).includes(term)
     d.open=!d.hidden&&!!term
   }
   update()
 }
 for(const tab of tabs)tab.onclick=()=>{active=tab.dataset.group;filter()}
 search.oninput=filter
 toggle.onclick=()=>{
   const open=items.some(d=>!d.hidden&&!d.open)
   items.filter(d=>!d.hidden).forEach(d=>d.open=open)
   update()
 }
 items.forEach(d=>d.ontoggle=update)
 filter()
}



function studentAcademic(){
 const programs=list('programs').map(r=>r.values)
 const master=v=>/master|avansate|ciclul\s*(ii|2)\b/i.test([v.title,v.category,v.level].join(' '))
 const draw=(path)=>'<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
 const book=draw('M12 5v15M12 5C8 2 4 3 2 4v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-4-2-7-1-10 1Z')
 const file=draw('M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8')
 const cap=draw('M1 8l11-5 11 5-11 5zM5 10v7c4 4 10 4 14 0v-7M23 8v9')
 const diploma=draw('M3 9l15-6c4-1 6 5 3 7L6 16M3 9c-4 2-1 9 3 7s1-9-3-7M12 12l3 9 2-4 4 1-4-8')
 const rows=items=>items.map(v=>'<details class="studyRow"><summary>'+esc(v.title)+'</summary><div class="studyContent">'+(richText(v,'text')||content(v.text,fontStyle(v,'text')))+'</div></details>').join('')
 const art='<svg class="studyArt" width="420" height="160" viewBox="0 0 420 160" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><g transform="translate(8 4)"><path d="M80 10h147q6 0 5 7l-21 97H57L77 15q1-5 3-5Z M84 17h140l-19 90H65Z M57 114l-47 24q-5 4 4 6l158 5 39-35M10 138l162 5 39-29M76 120l113 1-18 12-117-2zM110 135l32 1-6 5-34-1zM125 49l-17 13 17 12M151 43l-15 38M163 49l17 13-17 12"/><path d="M260 64q-12 0-12 14t12 15l122-4 9-7-8-5 7-9-115-9zM260 64q-9 13 0 29M270 67l112 3M269 88l112-5M255 94q-12 0-12 15t12 16l133-4 9-8-8-6 7-10-130-5zM255 94q-9 15 0 31M267 99l119 1M265 119l121-5M250 126q-10 0-10 10t10 12l135-3 10-8-10-10zM250 126q-7 12 0 22M260 130l124 1M260 143l125-4"/><g opacity=".28"><path d="M84 24l-12 55M89 24l-14 67M94 24l-16 76M207 34l-13 64M212 30l-14 70M217 25l-15 75M19 151h380M32 155h330"/></g></g></svg>'
 return '<div class="studyTabs" role="tablist" aria-label="Studii"><button role="tab" aria-selected="true" aria-controls="studyPrograms">'+book+'Programe de studii</button><button role="tab" aria-selected="false" aria-controls="studyPlans" tabindex="-1">'+file+'Planuri de studii</button></div><section id="studyPrograms" role="tabpanel" class="studyColumns"><div><h2>'+cap+'Licență</h2>'+rows(programs.filter(v=>!master(v)))+'</div><div><h2>'+diploma+'Master</h2>'+rows(programs.filter(master))+art+'</div></section><section id="studyPlans" role="tabpanel" hidden>'+block('plans',v=>'<div class="studyPlan">'+link(v.file,v.category+' · '+v.title)+'</div>')+'</section><section class="studyExtras">'+title('Premianții olimpiadelor')+grid('awards',v=>'<a href="'+url(v.photo)+'">'+pic(v.photo,v.title)+esc(v.title)+'</a>')+title('Activități și repere')+block('students',olympiad)+'</section>'
}

function setupSiteSearch(){
 const dialog=document.createElement('dialog')
 dialog.id='siteSearchDialog'
 dialog.setAttribute('aria-labelledby','siteSearchTitle')
 const glyph=(d)=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
 const magnify=glyph('M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0m-2 5 7 7')
 const arrow=glyph('M3 12h17m-7-7 7 7-7 7')
 const file=glyph('M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h8')
 dialog.innerHTML='<div class="siteSearchHead"><h2 id="siteSearchTitle">Caută pe site</h2><button type="button" class="siteSearchClose" aria-label="Închide căutarea">'+glyph('M5 5l14 14M19 5 5 19')+'</button></div><form class="siteSearchForm"><div>'+magnify+'<input type="search" aria-label="Caută pe site" placeholder="Introdu un cuvânt…" autocomplete="off" autofocus></div><button type="submit">Caută</button></form><p class="siteSearchCount" role="status"></p><div class="siteSearchResults"></div>'
 app.append(dialog)
 const input=dialog.querySelector('input'),results=dialog.querySelector('.siteSearchResults'),count=dialog.querySelector('.siteSearchCount')
 const normalize=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const entries=()=>{
 const items=Object.entries(nav).filter(([k])=>k!=='home').map(([k,t])=>({title:t,sub:'Secțiune',href:'?view='+k,ico:icon('info'),body:k==='despre'?'despre catedra':k==='tendinte'?'istoricul catedrei':''}))
 items.push({title:'Programe de studii',sub:'Studenți',href:'?view=studenti',ico:icon('book')},{title:'Planuri de studii',sub:'Studenți',href:'?view=studenti&tab=plans',ico:file},{title:'Studii de master',sub:'Studenți · Tehnologii informaționale avansate',href:'?view=studenti',ico:icon('cap')})
 const kinds={people:['profesor','Profesori','school'],news:['noutati','Noutăți','info'],programs:['studenti','Programe de studii','book'],plans:['studenti','Planuri de studii','book'],history:['tendinte','Istoric','clock'],about:['despre','Catedra','info'],media:['media','Media','img'],videos:['media','Media','img'],students:['studenti','Studenți','cap'],awards:['studenti','Studenți','cap']}
 for(const row of rows){
 const config=kinds[row.kind];if(!config)continue
 const v=row.values||{},title=v.name||v.title;if(!title)continue
 const [route,sub,k]=config
 const href='?view='+route+(row.kind==='people'?'&id='+encodeURIComponent(row.id):row.kind==='news'?'&article='+encodeURIComponent(row.id):row.kind==='plans'?'&tab=plans':'')
 items.push({title,sub,href,ico:icon(k),body:[v.role,v.text,v.excerpt,v.category,v.year,v.email].filter(Boolean).join(' ')})
 }
 return items
 }
 function searchNow(){
 const term=normalize(input.value).trim(),words=term.split(/\s+/).filter(Boolean)
 if(!words.length){count.textContent='Introdu un termen pentru a căuta în conținutul site-ului.';results.replaceChildren();return}
 const matches=entries().map(e=>({...e,rank:normalize(e.title).includes(term)?0:1})).filter(e=>words.every(w=>normalize([e.title,e.sub,e.body].join(' ')).includes(w))).sort((a,b)=>a.rank-b.rank)
 count.textContent=matches.length+' '+(matches.length===1?'rezultat':'rezultate')
 results.innerHTML=matches.slice(0,100).map(e=>'<a href="'+e.href+'">'+e.ico+'<span><strong>'+esc(e.title)+'</strong><small>'+esc(e.sub)+'</small></span>'+arrow+'</a>').join('')
 if(matches.length>100)count.textContent+=' · primele 100 afișate'
 if(!matches.length)results.textContent='Nu am găsit rezultate. Încearcă alt termen.'
 }
 dialog.querySelector('form').onsubmit=e=>{e.preventDefault();searchNow()}
 input.oninput=searchNow
 dialog.querySelector('.siteSearchClose').onclick=()=>dialog.close()
 results.onclick=e=>{if(e.target.closest('a'))dialog.close()}
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
 return ()=>{if(!dialog.open){dialog.showModal();searchNow();input.focus()}}
}

function newsAttachments(n){const links=(Array.isArray(n.attachments)?n.attachments:[]).filter(u=>typeof u==='string'&&url(u)!=='#');return links.length?'<section class="newsAttachments"><h2>Documente atașate</h2>'+links.map(u=>{let name=u.split('/').pop().split('?')[0];try{name=decodeURIComponent(name)}catch{}const d=new URL(u,location.href);if(d.origin==='https://bdghyrhmgzoxsyqnbpym.supabase.co'&&d.pathname.startsWith('/storage/v1/object/public/iti-public/'))d.searchParams.set('download',name);return '<a href="'+url(d.href)+'" download="'+esc(name)+'" target="_blank" rel="noopener noreferrer">'+icon('book')+'<span>'+esc(name)+'</span><span>Descarcă ↓</span></a>'}).join('')+'</section>':''}
