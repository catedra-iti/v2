async function optimizePhoto(file){
 const limit=52428800,maxSide=2560;
 const src=URL.createObjectURL(file);
 try{
  const img=new Image();
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Fotografia nu poate fi citită: '+file.name));img.src=src});
  const scale=Math.min(1,maxSide/Math.max(img.naturalWidth,img.naturalHeight));
  if(scale===1&&file.size<=1024*1024)return file;
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Browserul nu permite optimizarea fotografiei.');
  ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',0.9));
  if(!blob||blob.type!=='image/webp'){if(file.size<=limit)return file;throw Error('Browserul nu poate comprima fotografia: '+file.name)}
  if(scale===1&&blob.size>=file.size&&file.size<=limit)return file;
  if(blob.size>limit)throw Error('Fotografia optimizată depășește 50 MB: '+file.name);
  return new File([blob],file.name.replace(/\.[^.]+$/,'.webp'),{type:'image/webp'});
 }finally{URL.revokeObjectURL(src)}
}

const sections={dashboard:'Panou principal',contacts:'Contacte',news:'Noutăți',people:'Profesori',students:'Activități studențești',awards:'Premianți',programs:'Programe de studii',plans:'Planuri de studii',media:'Galerie foto',videos:'Video și resurse',about:'Despre catedră',history:'Istoric',stats:'Cifre și repere',settings:'Setări site',search:'Căutare globală',drafts:'Ciorne',revisions:'Versiuni',trash:'Coș de reciclare',audit:'Jurnal de activitate',messages:'Mesaje',team:'Utilizatori',account:'Contul meu'}
const fields={news:'title dateIso category excerpt content photo photos attachments',people:'name role email photo cv field subjects bio office officeHours researchTags achievements publications',students:'title date text',awards:'title photo',programs:'title text',plans:'title category file',media:'title category photo',videos:'title category url',about:'title text',history:'year title text',stats:'title value',settings:'title faculty photo file'}
const labels={title:'Titlu',dateIso:'Data publicării',category:'Categorie',excerpt:'Rezumat',content:'Textul articolului',photo:'Imagine',photos:'Imagini suplimentare',attachments:'Documente atașate',name:'Nume și prenume',role:'Funcție',email:'E-mail',cv:'CV',field:'Domeniu',subjects:'Discipline',bio:'Biografie',office:'Birou',officeHours:'Consultații',researchTags:'Domenii de cercetare',achievements:'Realizări',publications:'Publicații',date:'Data sau perioada',text:'Conținut',file:'Document',url:'Adresă web',year:'An',value:'Valoare',faculty:'Facultate',phone:'Telefon',address:'Adresă'}
const repeat=['attachments','photos','researchTags','achievements','publications']
const files={attachments:'.pdf,.doc,.docx,.tex,.zip',photo:'image/jpeg,image/png,image/webp',photos:'image/jpeg,image/png,image/webp',cv:'.pdf,.doc,.docx',file:'.pdf,.doc,.docx',url:'video/mp4'}
let role,email,section='dashboard',messages=[],team=[],draftRows=[],logRows=[],workflowError=''
function login(){
 role=null;rows=[];team=[];messages=[]
 app.innerHTML=`<header><div class="top wrap">${brand}<a href="index.html">Înapoi la site</a></div></header><main class="login"><small>UPSC · CATEDRA ITI</small><h1>Administrare</h1><p>Acces pentru administratorii și redactorii catedrei.</p><form id="auth"><label>E-mail<input name="email" type="email" autocomplete="username" required></label><label>Parolă<input type="password" autocomplete="current-password" name="password" required></label><button>Autentificare</button></form></main>`
 $('#auth').onsubmit=e=>{e.preventDefault();run(e.submitter,async()=>{await check(db.auth.signInWithPassword(Object.fromEntries(new FormData(e.target))));await start()})}
}
async function start(){
 const {data:{session}}=await db.auth.getSession()
 if(!session)return login()
 email=session.user.email.toLowerCase()
 try{
 const me=await check(db.from('iti_team').select('role').eq('email',email).maybeSingle())
 if(!me)throw Error('Contul nu are acces la administrare.')
 role=me.role;section='dashboard';await refresh()
 }catch(e){await db.auth.signOut({scope:'local'});login();throw e}
}
async function refresh(){
 await loadRows()
 if(role!=='editor')messages=await check(db.from('iti_messages').select('*').order('created_at',{ascending:false}))
 if(section==='team')team=await check(db.from('iti_team').select('*').order('email'))
 workflowError=''
 try{
 if(section==='drafts')draftRows=await check(db.from('iti_drafts').select('*').order('updated_at',{ascending:false}).limit(200))
 if(['revisions','trash','audit'].includes(section)){
 let query=db.from('iti_content_log').select('*').order('occurred_at',{ascending:false}).order('event_id',{ascending:false})
 if(section==='trash')query=query.eq('operation','DELETE')
 if(section==='revisions')query=query.eq('operation','UPDATE')
 logRows=await check(query.limit(200))
 }
 }catch(e){draftRows=[];logRows=[];workflowError='Funcționalitatea nu este disponibilă: '+e.message}
 render()
}
const action=(key,text,cls='')=>`<button class="${cls}" data-action="${esc(key)}">${esc(text)}</button>`
const roleName={owner:'Administrator principal',admin:'Administrator',editor:'Redactor'}

function contactData(s){
 const split=v=>String(v||'').split(/[;,\n]+/).map(x=>x.trim()).filter(Boolean)
 const email=!s.contactsEdited&&(!s.email||s.email.trim()==='catedra.iti.ust@gmail.com')?'iticatedra@gmail.com, catedra.iti@upsc.md':s.email
 return {...s,emails:split(email).flatMap(v=>v.split(/\s+/)).filter(Boolean),phones:split(s.phone)}
}
function contactBlock(s){
 const v=contactData(s)
 return `<div class="contactInfo">
 ${v.address?`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.address)}" target="_blank" rel="noopener">${esc(v.address)}</a>`:''}
 ${v.phones.map(p=>`<a href="tel:${p.replace(/[^\d+]/g,'')}">${esc(p)}</a>`).join('')}
 ${v.emails.map(e=>`<a href="mailto:${esc(e)}">${esc(e)}</a>`).join('')}
 ${v.hours?richText(v,"hours")||`<div class="text"${fontStyle(v,"hours")}>${esc(v.hours)}</div>`:''}
 ${v.url&&url(v.url)!=='#'?`<a href="${url(v.url)}" target="_blank" rel="noopener">Facebook ↗</a>`:''}</div>`
}

function contactsForm(){
 const v=contactData(list('settings')[0].values)
 return `<p>Datele apar pe pagina Contact și în subsolul tuturor paginilor.</p>
 <div class="contactEdit"><form id="contacts">
 <label>Adresa catedrei<input name="address" maxlength="250" required value="${esc(v.address)}"></label>
 <label>Telefoane <small>Un număr pe rând</small><textarea name="phone" maxlength="300" rows="2">${esc(v.phones.join('\n'))}</textarea></label>
 <label>Adrese de e-mail <small>O adresă pe rând</small><textarea name="email" maxlength="600" required rows="2">${esc(v.emails.join('\n'))}</textarea></label>
 <label>Program de lucru<textarea name="hours" rows="2" maxlength="400" placeholder="Zilele și orele de lucru">${esc(v.hours)}</textarea></label>
 <label>Link Facebook<input name="url" type="url" placeholder="https://www.facebook.com/…" value="${esc(v.url)}"></label>
 <button>Salvează și publică</button> <button type="reset" class="outline">Renunță</button>
 <p role="status"></p></form>
 <section><h3>Previzualizare</h3><div id="preview"></div>
 <a class="link" href="index.html?view=contact" target="_blank" rel="noopener">Vezi pagina Contact ↗</a></section></div>`
}
function bindContacts(){
 const form=$('#contacts'),row=list('settings')[0]
 const fonts=bindFonts(form,row.values,['hours'])
 function values(){
 const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]))
 return {...row.values,...data,rich:fonts(),contactsEdited:true}
 }
 function preview(){
 const data=values()
 $('#preview').innerHTML=contactBlock(data)
 const v=contactData(data)
 form.elements.email.setCustomValidity(!v.emails.length||v.emails.some(e=>!(/^[^\s@,;<>?&#]+@[^\s@,;<>?&#]+\.[^\s@,;<>?&#]+$/).test(e))?'Verifică adresele de e-mail.':'')
 form.elements.phone.setCustomValidity(v.phones.some(p=>!/\d/.test(p)||!/^[-+() .\d]+$/.test(p))?'Scrie câte un număr pe rând.':'')
 form.elements.address.setCustomValidity(data.address?'':'Completează adresa.')
 form.elements.url.setCustomValidity(data.url&&!/^https:\/\/(?:[\w-]+\.)*(?:facebook\.com|fb\.com)(?:[/?#]|$)/i.test(data.url)?'Introdu un link Facebook care începe cu https://.':'')
 }
 form.oninput=preview
 form.onreset=()=>setTimeout(preview,0)
 preview()
 form.onsubmit=e=>{
 e.preventDefault()
 run(e.submitter,async()=>{
 const v=values(),parsed=contactData(v)
 v.email=parsed.emails.join(', ')
 v.phone=parsed.phones.join('; ')
 const saved=await check(db.from('iti_content').update({values:v}).eq('id',row.id).eq('updated_at',row.updated_at).select().maybeSingle())
 if(!saved)throw Error('Datele au fost modificate între timp. Reîncarcă pagina și verifică valorile.')
 Object.assign(row,saved)
 toast('Contactele au fost actualizate pe site.')
 })
 }
}

function render(){
 const allowed=Object.keys(sections).filter(k=>role!=='editor'||!['messages','settings','team','contacts'].includes(k))
 const sidebar=allowed.map(k=>action('page:'+k,sections[k],k===section?'active':'')).join('')
 let html=''
 if(section==='dashboard'){
 html=`<p>Bun venit, ${esc(email)}. Modificările salvate sunt vizibile pe site-ul conectat la acest proiect Supabase.</p><div class="metrics">${['people','news','media','plans',...(role==='editor'?[]:['messages'])].map(k=>`<button data-action="page:${k}"><strong>${k==='messages'?messages.filter(m=>!m.seen).length:list(k).length}</strong>${k==='messages'?'Mesaje necitite':sections[k]}</button>`).join('')}</div><h2>Conținut recent</h2>`+items([...rows].sort((a,b)=>b.updated_at.localeCompare(a.updated_at)).slice(0,7).filter(r=>allowed.includes(r.kind)))
 }else if(['drafts','revisions','trash','audit'].includes(section)){
 html=workflowError?'<p role="status">'+esc(workflowError)+'</p>':workflowView()
 }else if(section==='search'){
 html='<p>Caută în conținutul site-ului, inclusiv în textul articolelor și biografiilor.</p><input type="search" id="globalFind" placeholder="Caută în toate secțiunile" aria-label="Căutare globală"><div id="globalResults"></div>'
 }else if(section==='contacts'){html=contactsForm()
 }else if(section==='messages'){
 html=messages.map(m=>`<article><time>${new Date(m.created_at).toLocaleString('ro-RO')}</time><h3>${esc(m.name)} · ${esc(m.email)}</h3><p class="text">${esc(m.message)}</p>${!m.seen?action('seen:'+m.id,'Marchează citit'):''} ${action('discard:'+m.id,'Șterge','danger')}</article>`).join('')||'Nu există mesaje.'
 }else if(section==='team'){
 html=role==='owner'?`<form id="member"><h3>Acordă acces</h3><p>Pentru un cont nou, verifică identitatea persoanei și alege o parolă temporară unică. Comunică parola separat. Pentru un cont existent, lasă parola necompletată și verifică adresa înainte de a acorda accesul.</p><label>E-mail<input type="email" required name="email"></label><label>Rol<select name="role"><option value="editor">Redactor</option><option value="admin">Administrator</option></select></label><label>Parolă temporară pentru cont nou<input type="password" name="temporary" autocomplete="new-password" minlength="14" maxlength="64"></label><button>Salvează accesul</button></form>`:''
 html+=team.map((m,i)=>`<article>${esc(m.email)} · ${roleName[m.role]} ${role==='owner'&&m.role!=='owner'?action('revoke:'+i,'Revocă','danger'):''}</article>`).join('')
 }else if(section==='account'){
 html=`<p>${esc(email)} · ${roleName[role]}</p><form id="password"><label>Parolă nouă<input type="password" name="password" autocomplete="new-password" required minlength="14" maxlength="64"></label><label>Repetă parola<input type="password" name="repeat" autocomplete="new-password" required minlength="14"></label><button>Schimbă parola</button></form>`
 }else{
 html=`<div class="tools"><input type="search" id="find" placeholder="Caută în listă" aria-label="Caută">${section!=='settings'?action('add','+ Adaugă'):''}</div>`+items(list(section))
 }
 app.innerHTML=`<header><div class="wrap top">${brand}<div><a href="index.html" target="_blank" rel="noopener">Vezi site-ul ↗</a> ${action('logout','Deconectare')}</div></div></header><div class="admin wrap"><aside><small>${roleName[role]}</small>${sidebar}</aside><main><small>ADMINISTRARE / CATEDRA ITI</small><h1>${sections[section]}</h1>${html}</main></div>`
 if(section==='contacts')bindContacts()
 if($('#globalFind')){
 const normalize=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const input=$('#globalFind')
 const search=()=>{const query=normalize(input.value).trim().split(/\s+/).filter(Boolean);const found=query.length?rows.filter(r=>fields[r.kind]&&allowed.includes(r.kind)&&query.every(w=>normalize(JSON.stringify(r.values)).includes(w))):[];$('#globalResults').innerHTML=query.length?'<p>'+found.length+' rezultate</p>'+items(found):'<p>Introdu un termen de căutare.</p>'}
 input.oninput=search;search()
 }
 if($('#find'))$('#find').oninput=e=>document.querySelectorAll('.record').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(e.target.value.toLowerCase()))
 if($('#member'))$('#member').onsubmit=e=>{e.preventDefault();run(e.submitter,async()=>{let v=Object.fromEntries(new FormData(e.target));v.email=v.email.trim().toLowerCase()
 const temporary=v.temporary;delete v.temporary
 if(temporary){
 const {error}=await db.functions.invoke('iti-team',{body:{...v,password:temporary}})
 if(error)throw Error('Crearea contului a eșuat. Verifică dacă adresa există deja și dacă parola respectă cerințele.')
 }else if(team.some(m=>m.email===v.email))await check(db.from('iti_team').update({role:v.role}).eq('email',v.email).select().single())
 else if(confirm('Acorzi acces unui cont existent cu adresa '+v.email+'?')) await check(db.from('iti_team').insert(v));else return
 await refresh();toast('Acces salvat.')})}
 if($('#password'))$('#password').onsubmit=e=>{e.preventDefault();let f=e.target;run(e.submitter,async()=>{let v=Object.fromEntries(new FormData(f));if(v.password!==v.repeat)throw Error('Parolele nu coincid.');await check(db.auth.updateUser({password:v.password}));await db.auth.signOut({scope:"others"});f.reset();toast('Parola a fost schimbată.')})}
}
function items(records){
 return records.map(({id,kind,values:v})=>`<article class="record">${kind==='people'?portrait(v):pic(v.photo)}<div><small>${sections[kind]} · ${esc(v.category||v.role||v.year||v.date||v.dateIso||'')}</small><h3>${esc(v.name||v.title)}</h3></div>${action('edit:'+id,'Editează','outline')}${kind!=='settings'?action('remove:'+id,'Șterge','danger'):''}</article>`).join('')||'<p>Lista este goală.</p>'
}
function workflowView(){
 if(section==='drafts')return '<p>Ciorne private. Fișierele locale nu sunt încărcate până la publicare.</p>'+ (draftRows.map(d=>'<article><small>'+esc(sections[d.kind])+' · '+esc(new Date(d.updated_at).toLocaleString('ro-RO'))+'</small><h3>'+esc(d.values.name||d.values.title||'Fără titlu')+'</h3>'+action('openDraft:'+d.id,'Editează')+' '+action('dropDraft:'+d.id,'Elimină ciorna','danger')+'</article>').join('')||'<p>Nu există ciorne.</p>')
 const entries=section==='trash'?logRows.filter(e=>!rows.some(r=>r.id===e.content_id)):logRows
 const opName={INSERT:'Creare',UPDATE:'Modificare',DELETE:'Ștergere'}
 return '<p>Ultimele 200 de evenimente disponibile, înregistrate de server după activare.</p>'+(entries.map(e=>{
 const v=(e.old_record||e.new_record)?.values||{}
 const current=rows.find(r=>r.id===e.content_id)
 return '<article><small>'+esc(sections[e.kind]||e.kind)+' · '+esc(new Date(e.occurred_at).toLocaleString('ro-RO'))+'</small><h3>'+esc(v.name||v.title||e.content_id)+'</h3><p>'+esc(opName[e.operation])+' · ID utilizator: '+esc(e.actor_id||'Sistem')+'</p>'+ (section==='trash'||section==='revisions'&&current?action('restore:'+e.event_id,'Restaurează','outline'):'')+'</article>'
 }).join('')||'<p>Nu există înregistrări.</p>')
}
function editor(r,d=null){
 const k=d?.kind||r?.kind||section,v=d?.values||r?.values||{},names=fields[k].split(' ')
 let draft=d
 if(d?.source_id&&(!r||r.updated_at!==d.base_updated_at)){toast('Ciorna se bazează pe o versiune veche. Verifică înregistrarea actuală înainte de publicare.');return}

 show(`<h2>${r?'Editare':'Adăugare'} · ${sections[k]}</h2><form id="edit">${names.map((f,i)=>{
 const multiple=repeat.includes(f),value=multiple?(v[f]||[]).join('\n'):v[f]??'',required=!i||['dateIso','content'].includes(f)
 const type={dateIso:'date',email:'email'}[f]||'text'
 return `<label>${labels[f]}${multiple?' · câte un element pe rând':''}${multiple||['text','content','bio','excerpt','subjects'].includes(f)?`<textarea name="${f}" ${required?'required':''}>${esc(value)}</textarea>`:`<input name="${f}" type="${type}" value="${esc(value)}" ${required?'required':''}>`}</label>${files[f]&&(f!=='url'||k==='videos')?((f==='photos'||(k==='media'&&!r&&f==='photo'))?`<div class="photoUploadGrid"><label class="photoUploadTile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="6" width="15" height="15" rx="3"/><path d="m4 17 5-5 8 7M7 3h11a3 3 0 0 1 3 3v10"/><circle cx="13" cy="10" r="1.5"/></svg><strong>Adaugă fotografii</strong><small data-upload-count>Niciun fișier selectat</small><input aria-label="Adaugă fotografii" type="file" data-field="${f}" accept="${files[f]}" multiple></label><label class="photoUploadTile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h7l2 2h9v12H3zM12 17v-6m-3 3 3-3 3 3"/></svg><strong>Adaugă folder</strong><small data-upload-count>Niciun folder selectat</small><input aria-label="Adaugă folder" type="file" data-field="${f}" accept="image/jpeg,image/png,image/webp" webkitdirectory multiple></label><small class="photoUploadHint">JPG, PNG, WebP · optimizare automată</small></div>`:`<div class="photoUploadGrid singleUpload"><label class="photoUploadTile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">${f==='url'?'<rect x="3" y="5" width="13" height="14" rx="3"/><path d="m16 10 5-3v10l-5-3"/>':f==='photo'?'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="15" cy="8" r="2"/><path d="m3 17 6-6 12 10"/>':'<path d="M6 3h8l4 4v14H6zM14 3v5h4M12 17v-6m-3 3 3-3 3 3"/>'}</svg><strong>${f==='photo'?'Adaugă imagine':f==='url'?'Adaugă video':'Adaugă document'}</strong><small data-upload-count>Niciun fișier selectat</small><input aria-label="Încarcă ${labels[f].toLowerCase()}" type="file" data-field="${f}" accept="${files[f]}" ${multiple?'multiple':''}></label><small class="photoUploadHint">${f==='photo'?'JPG, PNG, WebP · optimizare automată':(f==='url'?'MP4':f==='attachments'?'PDF, DOC, DOCX, TEX, ZIP':'PDF, DOC, DOCX')+' · maximum 50 MB per fișier'}</small></div>`):''}`
 }).join('')}<label>Ordine de afișare<input type="number" name="position" required value="${d?.position??r?.position??Math.min(0,...list(k).map(x=>x.position))-1}"></label><p>Salvarea publică imediat modificările. Încarcă numai fișiere destinate publicului.</p><div class="tools"><button type="button" class="outline" id="previewEdit">Previzualizează</button><button type="button" class="outline" id="saveDraft">Salvează ciorna</button><button>Salvează și publică</button></div><section id="editPreview" hidden aria-live="polite"></section></form>`)
 const form=$('#edit')
 for(const input of form.querySelectorAll('.photoUploadTile input'))input.addEventListener('change',()=>{input.parentElement.querySelector('[data-upload-count]').textContent=input.files.length?input.files.length+' fișiere selectate':'Niciun fișier selectat'})
 const fonts=bindFonts(form,v,['text','content','bio','excerpt','subjects','researchTags','achievements','publications'])
 const crop=k==='people'?bindPortrait(form,v):null
 $('#saveDraft').onclick=e=>run(e.currentTarget,async()=>{
 if([...form.querySelectorAll('[type=file]')].some(i=>i.files.length))throw Error('Ciorna salvează text și adrese existente. Elimină fișierele selectate sau publică doar după verificare.')
 const values={...v,rich:fonts()}
 if(crop)values.crop=crop()
 for(const f of names){const val=form.elements.namedItem(f).value.trim();values[f]=repeat.includes(f)?val.split('\n').map(x=>x.trim()).filter(Boolean):val}
 const position=Number(form.elements.position.value)
 if(!Number.isInteger(position))throw Error('Ordinea trebuie să fie un număr întreg.')
 const patch={kind:k,source_id:r?.id||null,base_updated_at:r?.updated_at||null,position,values}
 const query=db.from('iti_drafts')
 const saved=await check((draft?query.update(patch).eq('id',draft.id).eq('updated_at',draft.updated_at):query.insert(patch)).select().maybeSingle())
 if(!saved)throw Error('Ciorna a fost modificată între timp.')
 draft=saved;toast('Ciornă salvată. Site-ul public nu s-a modificat.')
 })
 $('#previewEdit').onclick=()=>{
 const result={...v,rich:fonts()}
 for(const f of names){const val=form.elements.namedItem(f).value.trim();result[f]=repeat.includes(f)?val.split('\n').map(x=>x.trim()).filter(Boolean):val}
 const panel=$('#editPreview')
 panel.hidden=false
 panel.innerHTML='<h3>Previzualizare nepublicată</h3><p>Fișierele noi selectate nu sunt încă încărcate. Aspectul final poate diferi de pagina publică.</p><article>'+names.map(f=>{const val=result[f];if(!val||Array.isArray(val)&&!val.length)return '';return '<div><small>'+esc(labels[f])+'</small>'+ (f==='photo'?pic(val):f==='photos'?val.map(x=>pic(x)).join(''):richText(result,f)||'<p class="text">'+esc(Array.isArray(val)?val.join('\n'):val)+'</p>')+'</div>'}).join('')+'</article>'
 panel.scrollIntoView({block:'nearest'})
 }
 form.onsubmit=e=>{e.preventDefault();run(e.submitter,async()=>{
 if(!confirm('Publici modificările pe site-ul conectat?'))return
 const result={...v,rich:fonts()}
 if(crop)result.crop=crop()
 for(const f of names){
 const val=form.elements.namedItem(f).value.trim()
 result[f]=repeat.includes(f)?val.split('\n').map(x=>x.trim()).filter(Boolean):val
 if(files[f]){
 const selected=[...form.querySelectorAll('[type=file]')].some(input=>input.dataset.field===f&&input.files.length)
 if(selected&&!repeat.includes(f))result[f]=''
 else if([result[f]].flat().some(x=>x&&url(x)==='#')){
 const field=form.elements.namedItem(f)
 field.focus()
 throw Error(labels[f]+': elimină adresa nevalidă din câmpul text. Pentru fișiere locale folosește butonul de încărcare; adresa se generează automat.')
 }
 }
 }
 const uploads=[],galleryUrls=[]
 for(const input of form.querySelectorAll('[type=file]'))for(const file of input.files){
 const f=input.dataset.field
 if(input.hasAttribute('webkitdirectory')&&!/\.(jpe?g|png|webp)$/i.test(file.name))continue
 if((f==='photos'||f==='photo')&&!/\.(jpe?g|png|webp)$/i.test(file.name))throw Error('Format foto neacceptat.')
 if(f==='attachments'&&!/\.(pdf|doc|docx|tex|zip)$/i.test(file.name))throw Error('Document neacceptat. Folosește PDF, DOC, DOCX, TEX sau ZIP.')
 const photo=f==='photos'||f==='photo'
 if(!photo&&file.size>52428800)throw Error('Fișierul depășește 50 MB.')
 uploads.push({input,file:photo?await optimizePhoto(file):file})
 }
 for(const {input,file} of uploads){
 if(file.size>52428800)throw Error('Fișierul depășește 50 MB.')
 const f=input.dataset.field,ext=file.name.split('.').pop().toLowerCase()
 const path=crypto.randomUUID()+(f==='attachments'?'/'+file.name.replace(/[^a-zA-Z0-9._-]/g,'_').slice(-120):'.'+ext),bucket=db.storage.from('iti-public')
 const mime={pdf:'application/pdf',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',tex:'text/plain',zip:'application/zip',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',mp4:'video/mp4'}[ext]
 if(!mime)throw Error('Format neacceptat: '+file.name)
 try{await check(bucket.upload(path,new Blob([file],{type:mime}),{contentType:mime}))}catch(err){throw Error('Încărcarea fișierului '+file.name+' a eșuat: '+(err.message||String(err)))}
 const u=bucket.getPublicUrl(path).data.publicUrl
 if(k==='media'&&!r&&f==='photo')galleryUrls.push(u)
 else if(f==='attachments')result.attachments.push(u);else if(f==='photos')result.photos.push(u);else result[f]=u
 }
 if(galleryUrls.length)result.photo=galleryUrls[0]
 if(k==='news')result.displayDate=new Date(result.dateIso+'T12:00:00').toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'})
 if(['plans','media','awards','videos'].includes(k)&&!result.file&&!result.photo&&!result.url)throw Error('Adaugă fișierul sau adresa web.')
 const patch={values:result,position:Number(form.elements.position.value)}
 const q=db.from('iti_content')
 if(k==='media'&&!r&&galleryUrls.length>1){
 const entries=galleryUrls.map((photo,i)=>({id:crypto.randomUUID(),kind:k,position:patch.position-galleryUrls.length+1+i,values:{...result,photo}}))
 await check(q.insert(entries))
 if(draft)try{await check(db.from('iti_drafts').delete().eq('id',draft.id).eq('updated_at',draft.updated_at))}catch(e){toast('Fotografiile au fost publicate, dar ciorna nu a fost eliminată.')}
 modal.close();await refresh();toast(galleryUrls.length+' fotografii au fost publicate.');return
 }
 const saved=await check((r?q.update(patch).eq('id',r.id).eq('updated_at',r.updated_at):q.insert({...patch,id:crypto.randomUUID(),kind:k})).select().maybeSingle())
 if(!saved)throw Error('Înregistrarea a fost modificată sau accesul a fost revocat. Reîncarcă pagina.')
 if(draft)try{await check(db.from('iti_drafts').delete().eq('id',draft.id).eq('updated_at',draft.updated_at))}catch(e){toast('Conținut publicat; ciorna a rămas salvată.');modal.close();await refresh();return}
 modal.close();await refresh();toast('Modificările au fost publicate.')
 })}
}
app.onclick=e=>{
 const b=e.target.closest('[data-action]');if(!b)return
 const [op,id]=b.dataset.action.split(':'),r=rows.find(x=>x.id===id)
 run(b,async()=>{
 if(op==='logout'){await db.auth.signOut({scope:'local'});return login()}
 if(op==='page')section=id
 if(op==='edit'||op==='add')return editor(r)
 if(op==='openDraft'){
 const d=draftRows.find(x=>x.id===id)
 if(!d)throw Error('Ciornă indisponibilă.')
 return editor(rows.find(x=>x.id===d.source_id),d)
 }
 if(op==='dropDraft'&&confirm('Elimini definitiv ciorna?')){
 const d=draftRows.find(x=>x.id===id)
 await check(db.from('iti_drafts').delete().eq('id',id).eq('updated_at',d.updated_at).select('id').single())
 }
 if(op==='restore'){
 const e=logRows.find(x=>x.event_id===id),old=e?.old_record
 if(!old||!fields[old.kind])throw Error('Versiune indisponibilă.')
 const current=rows.find(x=>x.id===e.content_id)
 if(e.operation==='DELETE'&&current||e.operation==='UPDATE'&&(!current||current.kind!==old.kind))throw Error('Starea înregistrării s-a schimbat. Reîncarcă lista.')
 if(!confirm('Restaurezi versiunea selectată și o publici imediat?'))return
 const patch={values:old.values,position:old.position}
 const query=db.from('iti_content')
 await check((current?query.update(patch).eq('id',current.id).eq('updated_at',current.updated_at):query.insert({...patch,id:old.id,kind:old.kind})).select().single())
 toast('Versiunea a fost restaurată.')
 }
 if(op==='remove'&&confirm('Ștergi înregistrarea de pe site? Fișierele rămân în stocare.'))await check(db.from('iti_content').delete().eq('id',id).eq('updated_at',r.updated_at).select().single())
 if(op==='seen')await check(db.from('iti_messages').update({seen:true}).eq('id',id))
 if(op==='discard'&&confirm('Ștergi definitiv mesajul?'))await check(db.from('iti_messages').delete().eq('id',id))
 if(op==='revoke'&&confirm('Revoci drepturile de administrare?'))await check(db.from('iti_team').delete().eq('email',team[Number(id)].email))
 await refresh()
 })
}
run(null,start)





async function importWord(file){
 if(!/\.docx$/i.test(file.name)||file.size>20*1024*1024)throw Error('Alege un document DOCX de maximum 20 MB.')
 const bytes=new Uint8Array(await file.arrayBuffer()),v=new DataView(bytes.buffer)
 let end=-1
 for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(v.getUint32(i,true)===0x06054b50&&i+22+v.getUint16(i+20,true)===bytes.length){end=i;break}
 if(end<0)throw Error('Document ZIP invalid.')
 let p=v.getUint32(end+16,true),xml
 for(let n=0;n<v.getUint16(end+10,true);n++){
   if(p+46> end||v.getUint32(p,true)!==0x02014b50)throw Error('Arhivă invalidă.')
   const len=v.getUint16(p+28,true),extra=v.getUint16(p+30,true),comment=v.getUint16(p+32,true)
   const name=new TextDecoder().decode(bytes.subarray(p+46,p+46+len))
   if(name==='word/document.xml'){
     const method=v.getUint16(p+10,true),compressed=v.getUint32(p+20,true),size=v.getUint32(p+24,true),offset=v.getUint32(p+42,true)
     if(v.getUint16(p+8,true)&1||size>8*1024*1024||offset+30>bytes.length||v.getUint32(offset,true)!==0x04034b50)throw Error('Document protejat sau prea mare.')
     const start=offset+30+v.getUint16(offset+26,true)+v.getUint16(offset+28,true)
     if(start+compressed>bytes.length)throw Error('Arhivă incompletă.')
     let data=bytes.subarray(start,start+compressed)
     if(method===8){
       const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
       const chunks=[];let total=0
       while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>8*1024*1024){await reader.cancel();throw Error('Document prea mare.')}chunks.push(value)}
       data=new Uint8Array(await new Blob(chunks).arrayBuffer())
     }else if(method!==0)throw Error('Compresie nesuportată.')
     if(data.length!==size)throw Error('Document incomplet.')
     xml=new TextDecoder().decode(data);break
   }
   p+=46+len+extra+comment
 }
 if(!xml||/<!DOCTYPE/i.test(xml))throw Error('Document Word invalid.')
 const doc=new DOMParser().parseFromString(xml,'application/xml'),ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main'
 if(doc.querySelector('parsererror'))throw Error('XML invalid.')
 const children=(node,name)=>Array.from(node?.children||[]).filter(x=>x.namespaceURI===ns&&x.localName===name)
 const child=(node,name)=>children(node,name)[0]
 const val=(node)=>node?.getAttributeNS(ns,'val')
 const enabled=(node)=>!!node&&!['0','false','off','none'].includes(val(node))
 const ops=[]
 for(const para of doc.getElementsByTagNameNS(ns,'p')){
   for(const run of para.getElementsByTagNameNS(ns,'r')){
     const pr=child(run,'rPr'),a={}
     for(const [word,format] of [['b','bold'],['i','italic'],['u','underline'],['strike','strike']])if(enabled(child(pr,word)))a[format]=true
     const color=val(child(pr,'color'));if(/^[0-9a-f]{6}$/i.test(color||''))a.color='#'+color
     const size=Number(val(child(pr,'sz')))/2+'pt';if(sizes.includes(size))a.size=size
     for(const node of run.children){
       if(node.namespaceURI!==ns)continue
       const insert=node.localName==='t'?node.textContent:node.localName==='tab'?'\t':['br','cr'].includes(node.localName)?'\n':''
       if(insert)ops.push({insert,attributes:a})
     }
   }
   const pr=child(para,'pPr'),a={},style=val(child(pr,'pStyle'))||'',heading=/^(?:heading|titlu)\s*([123])$/i.exec(style)
   if(heading)a.header=Number(heading[1])
   const align=val(child(pr,'jc'));if(['center','right','both'].includes(align))a.align=align==='both'?'justify':align
   ops.push({insert:'\n',attributes:a})
 }
 if(!ops.some(o=>o.insert.trim()))throw Error('Documentul nu conține text importabil.')
 return cleanOps(ops)
}

function bindFonts(form,record,keys){
 const editors=[]
 if(!window.Quill)return ()=>record.rich||{}
 for(const kind of ['font','size']){
   const attr=Quill.import('attributors/style/'+kind)
   attr.whitelist=kind==='font'?[...typefaces.keys()].filter(Boolean):sizes
   Quill.register(attr,true)
 }
 for(const area of form.querySelectorAll('textarea')){
   const key=area.name
   if(!keys.includes(key))continue
   const label=area.closest('label'),name=labels[key]||'Program de lucru'
   const box=document.createElement('section')
   box.className='writer'
   box.innerHTML='<div class="tools" role="group" aria-label="Formatare · '+esc(name)+'"></div><div class="draft"></div>'
   label.after(box)
   const bar=box.firstElementChild
   const q=new Quill(box.lastElementChild,{theme:null,formats:['font','size','bold','italic','underline','align','strike','color','background','header','list','link','table'],modules:{toolbar:false,table:true,history:{userOnly:true}}})
   q.root.setAttribute('aria-label',name)
   q.root.setAttribute('aria-multiline','true')
   q.root.setAttribute('role','textbox')
   const base=record.fonts?.[key]
   if(typefaces.has(base))q.root.style.fontFamily=base
   const required=area.required
   area.required=false
   area.hidden=true
   area.style.display='none'
   label.onclick=e=>{if(e.target===label)q.focus()}
   let dirty=false,range=null
   function reset(){
     if(richText(record,key))q.setContents(cleanOps(record.rich[key]),'silent')
     else q.setText(area.defaultValue,'silent')
     q.history.clear()
     range=null;dirty=false
   }
   reset()
   const pick=(type,title,options)=>{
     const s=document.createElement('select')
     s.setAttribute('aria-label',title+' · '+name)
     for(const [id,text] of options)s.add(new Option(text,id))
     s.onchange=()=>apply(type,s.value||false)
     bar.append(s)
     return s
   }
   const font=pick('font','Font',[['',base||'Implicit'],...[...typefaces].slice(1)])
   const size=pick('size','Mărime',[['','Auto'],...sizes.map(n=>[n,n.replace('pt',' pt')])])
   const heading=pick('header','Stil paragraf',[['','Normal'],['1','Titlu 1'],['2','Titlu 2'],['3','Titlu 3']])
   heading.onchange=()=>apply('header',Number(heading.value)||false)
   const list=pick('list','Listă',[['','Fără listă'],['bullet','Cu marcatori'],['ordered','Numerotată']])
   function apply(type,value){
     const selection=range&&{index:range.index,length:range.length}
     if(!q.hasFocus()){
       q.focus({preventScroll:true})
       if(selection)q.setSelection(selection.index,selection.length,'silent')
     }
     if(type==='clear'){
       const r=q.getSelection()
       if(r?.length)q.removeFormat(r.index,r.length,'user')
       else for(const k of ['bold','italic','underline','font','size','align','strike','color','background','header','list','link'])q.format(k,false,'user')
     }else q.format(type,value,'user')
     range=q.getSelection()
     refresh()
   }
   const buttons=[]
   function button(type,text,title,val){
     const b=document.createElement('button')
     b.type='button';b.title=title;b.setAttribute('aria-label',title);b.innerHTML=text
     b.onmousedown=e=>e.preventDefault()
     b.onclick=()=>apply(type,type==='align'?val:b.getAttribute('aria-pressed')!=='true')
     buttons.push({b,type,val});bar.append(b)
   }
   button('bold','<b>B</b>','Îngroșat (Ctrl+B)')
   button('italic','<i>I</i>','Înclinat (Ctrl+I)')
   button('underline','<u>U</u>','Subliniat (Ctrl+U)')
   button('strike','<s>S</s>','Text tăiat')
   const palette=[['','Implicit'],['#142b50','Albastru ITI'],['#000000','Negru'],['#b91c1c','Roșu'],['#166534','Verde'],['#1d4ed8','Albastru'],['#fef08a','Galben']]
   pick('color','Culoare text',palette)
   pick('background','Evidențiere',palette)
   for(const [val,title,x] of [[false,'La stânga',2],['center','Centrat',5],['right','La dreapta',8],['justify','Justificat',2]]){
     const w=val==='justify'?20:14
     button('align','<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2" d="M2 4h20M'+x+' 9h'+w+'M2 14h20M'+x+' 19h'+w+'"/></svg>',title,val)
   }
   button('clear','T<sub>×</sub>','Șterge formatarea')
   function action(title,caption,fn){
     const b=document.createElement('button');b.type='button';b.title=title;b.setAttribute('aria-label',title);b.textContent=caption;b.onmousedown=e=>e.preventDefault();b.onclick=fn;bar.append(b)
   }
   action('Anulează','↶',()=>q.history.undo())
   action('Refă','↷',()=>q.history.redo())
   action('Inserează link HTTPS','Link',()=>{
     const address=prompt('Adresa HTTPS a linkului (gol pentru eliminare):');
     if(address===null)return;
     if(address&&!/^https:\/\//i.test(address)){toast('Folosește o adresă HTTPS.');return}
     apply('link',address||false)
   })
   action('Importă document Word','Word',()=>{
     const input=document.createElement('input');input.type='file';input.accept='.docx'
     input.onchange=async()=>{
       if(!input.files[0])return
       try{
         const ops=await importWord(input.files[0])
         if(!box.isConnected)return
         if(q.getText().trim()&&!confirm('Înlocuiești textul existent cu documentul Word? Poți anula din editor.'))return
         q.history.cutoff();q.setContents(ops,'user');q.history.cutoff()
         toast('Text importat. Verifică formatarea; imaginile și structura tabelelor nu sunt importate.')
       }catch(e){toast('Import Word: '+e.message)}
     };input.click()
   })
   const tableModule=q.getModule('table')
   if(tableModule){
     const tableAction=fn=>{
       q.focus()
       if(range)q.setSelection(Math.min(range.index,q.getLength()-1),0,'silent')
       q.history.cutoff();fn();q.history.cutoff()
     }
     action('Inserează tabel','Tabel',()=>tableAction(()=>{
       if(tableModule.getTable()[0]){toast('Ieși din tabel înainte de a insera altul.');return}
       const rows=prompt('Număr de rânduri (1–20):','3')
       if(rows===null)return
       const cols=prompt('Număr de coloane (1–10):','3')
       if(cols===null)return
       if(!/^\d+$/.test(rows)||!/^\d+$/.test(cols)||+rows<1||+rows>20||+cols<1||+cols>10){toast('Dimensiuni invalide.');return}
       tableModule.insertTable(+rows,+cols)
     }))
     const menu=document.createElement('select')
     menu.setAttribute('aria-label','Editare tabel')
     for(const [value,label] of [['','Editare tabel'],['insertRowAbove','Rând deasupra'],['insertRowBelow','Rând dedesubt'],['insertColumnLeft','Coloană la stânga'],['insertColumnRight','Coloană la dreapta'],['deleteRow','Șterge rând'],['deleteColumn','Șterge coloană'],['deleteTable','Șterge tabel']])menu.add(new Option(label,value))
     menu.onchange=()=>{const method=menu.value;menu.value='';if(!method)return;tableAction(()=>{
       if(!tableModule.getTable()[0]){toast('Selectează o celulă din tabel.');return}
       if(method.startsWith('delete')&&!confirm('Confirmi eliminarea? Poți anula din editor.'))return
       tableModule[method]()
     })}
     bar.append(menu)
   }
   function refresh(){
     const a=q.hasFocus()?q.getFormat():q.getFormat(range||{index:0,length:0})
     font.value=a.font||'';size.value=a.size||'';heading.value=a.header||'';list.value=a.list||''
     for(const {b,type,val} of buttons)if(type!=='clear')b.setAttribute('aria-pressed',String(type==='align'?(a.align||false)===val:!!a[type]))
   }
   q.on('selection-change',r=>{if(r){range=r;refresh()}})
   q.on('text-change',()=>{
     dirty=true
     area.value=q.getText().slice(0,-1)
     range=q.getSelection()
     refresh()
     area.dispatchEvent(new Event('input',{bubbles:true}))
   })
   form.addEventListener('reset',()=>setTimeout(()=>{reset();refresh()},0))
   form.addEventListener('submit',e=>{
     if((required&&!area.value.trim())||(area.maxLength>0&&area.value.length>area.maxLength)){
       e.preventDefault();e.stopImmediatePropagation();q.focus()
       toast(required&&!area.value.trim()?'Completează câmpul „'+name+'”.':'Limita este de '+area.maxLength+' caractere.')
     }
   },true)
   editors.push(out=>{
     if(!dirty)return
     const ops=cleanOps(q.getContents().ops)
     if(ops.some(o=>Object.keys(o.attributes).length))out[key]=ops
     else delete out[key]
   })
   refresh()
 }
 return ()=>{const out={...record.rich};for(const save of editors)save(out);return out}
}
function bindPortrait(form,record){
 const field=form.elements.photo,upload=form.querySelector('[data-field="photo"]')
 const box=document.createElement('section')
 box.className='cropPanel'
 box.innerHTML=`<strong>Încadrare portret</strong>
 <div class="cropGrid"><span class="portraitFrame"><img alt="Previzualizare portret" draggable="false"></span>
 <div><label>Mărire<input type="range" min="1" max="4" step="0.01"></label>
 <label>Orizontal<input type="range" min="0" max="100" step="0.1"></label>
 <label>Vertical<input type="range" min="0" max="100" step="0.1"></label>
 <button class="outline" type="button">Fără decupare</button></div></div>
 <small>Trage fotografia sau folosește glisoarele. Imaginea originală se păstrează.</small>`
 upload.closest('label').after(box)
 const img=box.querySelector('img'),frame=img.parentElement,[zoom,x,y]=box.querySelectorAll('input')
 let local,active,drag
 const value=()=>({x:+x.value,y:+y.value,zoom:+zoom.value})
 function draw(){img.style.cssText=frameStyle(value())}
 function reset(c){
   active=!!c
   const v=framing(c)
   x.value=v.x;y.value=v.y;zoom.value=v.zoom
   draw()
   if(!active)img.style.objectFit='contain'
 }
 function apply(){active=true;img.style.objectFit='cover';draw()}
 box.oninput=apply
 box.querySelector('button').onclick=()=>reset()
 function release(){if(local)URL.revokeObjectURL(local);local=null}
 function load(){
   release()
   const file=upload.files[0],path=field.value.trim()
   box.hidden=!file&&(!path||url(path)==='#')
   if(box.hidden){img.removeAttribute('src');active=false;return}
   const src=file?(local=URL.createObjectURL(file)):asset(portraitSource(path))
   img.src=src
   reset(!file&&path===record.photo?record.crop:null)
 }
 field.oninput=load
 upload.onchange=load
 modal.addEventListener('close',release,{once:true})
 frame.onpointerdown=e=>{
   if(!img.naturalWidth)return
   frame.setPointerCapture(e.pointerId)
   const scale=Math.max(frame.clientWidth/img.naturalWidth,frame.clientHeight/img.naturalHeight)*+zoom.value
   drag={left:e.clientX,top:e.clientY,dx:img.naturalWidth*scale-frame.clientWidth,dy:img.naturalHeight*scale-frame.clientHeight,...value()}
 }
 frame.onpointermove=e=>{
   if(!drag||!frame.hasPointerCapture(e.pointerId))return
   if(drag.dx>0.1)x.value=drag.x-100*(e.clientX-drag.left)/drag.dx
   if(drag.dy>0.1)y.value=drag.y-100*(e.clientY-drag.top)/drag.dy
   apply()
 }
 frame.onlostpointercapture=()=>drag=null
 load()
 return ()=>active?value():null
}
