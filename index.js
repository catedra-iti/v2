
function contactData(s){
 const split=v=>String(v||'').split(/[;,\n]+/).map(x=>x.trim()).filter(Boolean)
 const email=!s.contactsEdited&&(!s.email||s.email.trim()==='catedra.iti.ust@gmail.com')?'iticatedra@gmail.com, catedra.iti@upsc.md':s.email
 return {...s,emails:split(email).flatMap(v=>v.split(/\s+/)).filter(Boolean),phones:split(s.phone)}
}
 const paths={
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
 const external=(k,href,label)=>`<a href="${href}" target="_blank" rel="noopener">${icon(k)}<span>${esc(label)}</span>${icon('out')}</a>`
 return `<footer class="itiFoot" id="subsol"><div class="wrap">
 <div class="footCols">
 <section><h3>Catedra ITI</h3>
 ${v.address?external('pin','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.address),v.address):''}
 ${group('phone',v.phones.map(p=>`<a href="tel:${p.replace(/[^\d+]/g,'')}">${esc(p)}</a>`))}
 ${group('mail',v.emails.map(e=>`<a href="mailto:${esc(e)}">${esc(e)}</a>`))}
 ${v.hours?group('clock',[`<span class="text">${esc(v.hours)}</span>`]):''}</section>
 <section><h3>Universitate</h3>
 ${external('school','https://upsc.md/','UPSC „Ion Creangă”')}
 ${external('book','https://upsc.md/organizare/facultatea-fizica-matematica-ti/',s.faculty||'Facultatea FMTI')}
 <a href="?view=despre">${icon('cap')}Despre catedră</a></section>
 <section><h3>Resurse</h3>
 <a href="?view=studenti">${icon('cap')}Studenți</a>
 <a href="?view=media">${icon('img')}Galerie foto și video</a>
 <a href="?view=contact">${icon('chat')}Contact</a>
 ${v.url&&url(v.url)!=='#'?external('fb',url(v.url),'Facebook'):''}</section></div>
 <div class="footBase"><a href="admin.html">${icon('lock')}Administrare</a>
 <button type="button" id="goTop">Înapoi sus ${icon('up')}</button></div></div></footer>`
}
function contactBlock(s){
 const v=contactData(s)
 const row=(key,label,html)=>html?'<div class="detail">'+icon(key)+'<div><b>'+label+'</b>'+html+'</div></div>':''
 const anchor=(href,label,external=false)=>'<a href="'+href+'"'+(external?' target="_blank" rel="noopener"':'')+'>'+esc(label)+'</a>'
 return row('pin','Adresă',v.address?anchor('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.address),v.address,true)+'<small>Deschide în Google Maps ↗</small>':'')+
 row('phone','Telefon',v.phones.map(p=>anchor('tel:'+p.replace(/[^0-9+]/g,''),p)).join(''))+
 row('mail','E-mail',v.emails.map(e=>anchor('mailto:'+esc(e),e)).join(''))+
 row('clock','Program',v.hours?content(v.hours):'')+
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
function portrait(v){
 const photo=asset(v.photo)==='./iti-130.png'?'./braicov-upsc.jpg':v.photo
 return pic(photo,v.name)
}
const nav={home:'Acasă',despre:'Catedra',profesori:'Profesori',studenti:'Studenți',media:'Media',noutati:'Noutăți',tendinte:'Istoric',contact:'Contact'}
let query,page
const a=(k,t)=>`<a href="${k==='home'?'./':'?view='+k}" ${k===page?'aria-current="page"':''}>${esc(t||nav[k])}</a>`
const content=v=>`<p class="text">${esc(v)}</p>`,link=(v,t)=>v?`<a class="link" href="${url(v)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`:''
const block=(k,f)=>list(k).map(({values:v,id})=>f(v,encodeURIComponent(id))).join('')
const title=t=>`<h2>${esc(t)}</h2>`
const grid=(k,f)=>`<div class="grid">${block(k,f)}</div>`
const news=(v,id)=>`<article>${pic(v.photo)}<time>${esc(v.displayDate||v.dateIso)}</time><h3>${a('noutati&article='+id,v.title)}</h3>${content(v.excerpt)}</article>`
function olympiad(v){
 const parts=v.text.split(/Anul (?:I|II–IV):/),intro=parts.shift()
 return '<article><time>'+esc(v.date)+'</time><h3>'+esc(v.title)+'</h3>'+intro.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>l.startsWith('•')?`<div>${esc(l)}</div>`:l.endsWith(':')?`<h3>${esc(l)}</h3>`:content(l)).join('')+parts.map((p,i)=>`<table><caption>${i?'Anii II–IV':'Anul I'}</caption>${p.split('\n').filter(l=>l.trim()).map(l=>{let [n,r]=l.trim().replace(/^- /,'').split(' – ');return `<tr><th>${esc(r?.replace(/[.;]$/,''))}</th><td>${esc(n)}</td></tr>`}).join('')}</table>`).join('')+'</article>'
}
const titleForPage=k=>'<h1>'+esc(nav[k])+'</h1>'
function academicProfile(t){
 const info=(key,label,value)=>value?`<div class="academicRow">${icon(key)}<div><b>${label}</b>${value}</div></div>`:''
 const section=(label,items)=>items?.length?`<section><h3>${label}</h3>${items.map(content).join('')}</section>`:''
 return `<article class="profile academic">
 <div class="identity">${portrait(t)}${link(t.cv,'Deschide CV')}</div>
 <div class="academicBody"><h1>${esc(t.name)}</h1><strong>${esc(t.role)}</strong>
 ${t.bio?content(t.bio):''}
 ${info('cap','Domeniu',esc(t.field))}
 ${info('book','Discipline',esc(String(t.subjects||'').replace(/^Discipline\\s*:\\s*/i,'')))}
 ${info('pin','Adresă',esc(t.office))}
 ${info('clock','Program',esc(t.officeHours))}
 ${info('mail','E-mail',t.email?`<a href="mailto:${esc(t.email)}">${esc(t.email)}</a>`:'')}
 ${t.researchTags?.length?`<section><h3>Interese de cercetare</h3>${t.researchTags.map(x=>'<span class="topic">'+esc(x)+'</span>').join('')}</section>`:''}
 ${section('Realizări',t.achievements)}${section('Publicații',t.publications)}</div></article>`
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
 case 'profesori':return search()+grid('people',(v,id)=>`<article class="person"><a class="portrait" href="?view=profesor&id=${id}">${portrait(v)}</a><h3>${a('profesor&id='+id,v.name)}</h3>${content(v.role)}${v.email?`<a class="staffEmail" href="mailto:${esc(v.email)}">${icon("mail")}${esc(v.email)}</a>`:""}</article>`)
 case 'despre':return link(s.file,'Buletinul informativ al catedrei')+block('about',v=>`<details><summary>${esc(v.title)}</summary>${content(v.text)}</details>`)
 case 'tendinte':return block('history',v=>`<article><time>${esc(v.year)}</time><h3>${esc(v.title)}</h3>${content(v.text)}</article>`)
 case 'studenti':return title('Programe de studii')+block('programs',v=>`<details><summary>${esc(v.title)}</summary>${content(v.text)}</details>`)+title('Planuri de studii')+block('plans',v=>link(v.file,v.category+' · '+v.title))+title('Premianții olimpiadelor')+grid('awards',v=>`<a href="${url(v.photo)}">${pic(v.photo,v.title)}${esc(v.title)}</a>`)+title('Activități și repere')+block('students',olympiad)
 case 'media':return title('Materiale video și resurse')+block('videos',v=>link(v.url,v.title))+title('Galerie foto')+gallery()
 case 'noutati':return (n?`<h1>${esc(n.title)}</h1><time>${esc(n.displayDate||n.dateIso)}</time>${content(n.content)}<div class="grid">${[...new Set([n.photo,...n.photos||[]])].filter(Boolean).map(u=>`<a href="${url(u)}">${pic(u)}</a>`).join('')}</div>`:'')+title('Arhiva noutăților')+search()+grid('news',news)
 case 'contact':return `<div class="columns reach"><section><h2>Date de contact</h2>${contactBlock(s)}</section><form id="contact"><label hidden aria-hidden="true">Website<input tabindex="-1" id="fax-site" autocomplete="off"></label>${title('Scrie catedrei')}<label>Nume<input autocomplete="name" placeholder="Nume și prenume" name="name" required maxlength="120"></label><label>E-mail<input type="email" autocomplete="email" placeholder="nume@exemplu.md" name="email" required maxlength="254"></label><label>Mesaj<textarea placeholder="Cu ce te putem ajuta?" name="message" required maxlength="4000"></textarea></label><button>${icon("mail")} Trimite mesajul</button><p role="status"></p></form></div>`
 default:return `<section class="hero">${pic(s.photo,'Colectivul catedrei ITI').replace('loading="lazy"','fetchpriority="high"')}<div>${esc(s.faculty)}<h1>${esc(s.title)}</h1>${a('despre','Despre catedră »')}<div class="slides"><button id="prev" aria-label="Anterior">‹</button><span role="status"></span><button id="next" aria-label="Următor">›</button><button id="playback" style="font-size:17px;padding:0"></button></div></div></section><div class="board"><section>${title('Evenimente')}<div class="grid">${list('news').slice(0,3).map(r=>news(r.values,r.id)).join('')}</div>${a('noutati','Toate noutățile »')}</section><section>${title('Anunțuri')}${list('students').slice(0,1).map(r=>a('studenti',r.values.title)).join('')}${a('studenti','Planuri de studii')}${a('profesori','Cadre didactice')}${link(s.file,'Buletin informativ')}</section></div>${title('Partenerii catedrei')}${partnerList()}${title('Catedra ITI în cifre')}<div class="facts">${block('stats',v=>`<div><strong>${esc(v.value)}</strong>${esc(v.title)}</div>`)}</div>`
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
 main.innerHTML=`${offline?'<p>Versiune locală. Conexiunea cu Supabase nu este disponibilă.</p>':''}${page==='home'?(history.state?.itiPrevious?'<div class="trail">'+backLink+'</div>':''):`<div class="trail">${backLink}<span>${a('home','Prima pagină')} » ${esc(nav[page]||'Profil academic')}</span></div>${page==='profesor'?'':titleForPage(page)}`}${body(s)}`
 if($('.goBack'))$('.goBack').onclick=()=>{
   if(history.state?.itiPrevious)history.back()
   else{
     const target=parent==='home'?'./':'?view='+parent
     if(location.protocol==='file:'){location.href=parent==='home'?'index.html':target;return}
     history.replaceState(null,'',target)
     navigate()
   }
 }
 main.removeAttribute('aria-busy')
 if(!$('footer')){
   app.insertAdjacentHTML('beforeend',footerHTML(s))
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
 $('#primary').classList.remove('open')
 $('#toggle').setAttribute('aria-expanded','false')
 revealSections(signal)
 setupPartners(signal)
 if($('#drawer')?.open)$('#drawer').close()
 if($('#search'))$('#search').oninput=e=>document.querySelectorAll('main article').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(e.target.value.toLowerCase()))
 if($('#contact'))$('#contact').onsubmit=e=>{e.preventDefault();let f=e.target;if(f.querySelector("#fax-site").value)return;run(e.submitter,async()=>{if(Date.now()-Number(sessionStorage.getItem("iti-sent")||0)<30000)throw Error("Așteaptă 30 de secunde înainte de a trimite alt mesaj.");await check(db.from('iti_messages').insert(Object.fromEntries(new FormData(f))));sessionStorage.setItem("iti-sent",String(Date.now()));f.reset();f.querySelector('p').textContent='Mesajul a fost trimis catedrei.'})}
 if($('#prev')){
   const photos=[...new Set([s.photo,...list('media').filter(r=>r.values.category==='Catedra ITI').map(r=>r.values.photo)].filter(Boolean))]
   const image=$('.hero img'), count=$('.slides span')
   $('.slides').hidden=!image||photos.length<2
   let index=0
   const update=()=>{count.textContent=(index+1)+' / '+photos.length}
   update()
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
       update()
     }
     incoming.src=asset(photos[index])
   }
   if(image && photos.length>1){
     const control=$('#playback')
     const meter=document.createElement('i')
     meter.className='slideTimer'
     meter.setAttribute('aria-hidden','true')
     control.parentElement.append(meter)
     const interval=5000
     let paused=false,timer,progress
     function schedule(){
       clearTimeout(timer)
       progress?.cancel()
       if(!paused && !document.hidden){
         if(!reducedMotion.matches) progress=meter.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],interval)
         timer=setTimeout(()=>{showSlide(1);schedule()},interval)
       }
     }
     function playback(){
       control.textContent=paused?'▶':'Ⅱ'
       control.title=paused?'Reia prezentarea':'Pauză'
       control.setAttribute('aria-label',control.title)
       count.setAttribute('aria-live',paused?'polite':'off')
       schedule()
     }
     control.onclick=()=>{paused=!paused;playback()}
     for(const [id,step] of [['prev',-1],['next',1]]) $('#'+id).onclick=()=>{
       showSlide(step)
       schedule()
     }
     document.addEventListener('visibilitychange',schedule,{signal})
     signal.addEventListener('abort',()=>{clearTimeout(timer);progress?.cancel()})
     playback()
   }
 }
 if(page==='media')setupGallery(signal)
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
 drawer.id='drawer'
 drawer.setAttribute('aria-label','Meniul principal')
 drawer.innerHTML='<div class="drawerHead"><img src="iti.svg" alt="ITI"><strong>Meniu</strong><button aria-label="Închide meniul" autofocus>×</button></div><nav aria-label="Navigare mobilă"></nav><div class="drawerUtils"></div>'
 app.append(drawer)
 const sync=()=>{if(scrollY>110)top.classList.add('compact');else if(scrollY<25)top.classList.remove('compact')}
 sync()
 window.addEventListener('scroll',sync,{passive:true})
 toggle.onclick=()=>{
   drawer.querySelector('nav').innerHTML=$('#primary').innerHTML
   drawer.querySelector('.drawerUtils').innerHTML=$('.utility .wrap').innerHTML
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


