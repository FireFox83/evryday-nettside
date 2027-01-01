const $ = (s, root=document) => root.querySelector(s)
// Teksten på siden er norsk i koden. På /en slås den opp i en.js. tr oversetter også lister.
const isEnglish = document.documentElement.lang==='en'
const tr = x => Array.isArray(x) ? x.map(tr) : typeof x==='string' ? window.english?.[x] ?? x : x
const all = (s, root=document) => [...root.querySelectorAll(s)]
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
all('[data-i]').forEach(el => el.outerHTML = icon(el.dataset.i))

const nav = $('#nav')
const toggle = $('.toggle')
function menu(open) {
  nav.classList.toggle('open',open)
  toggle.setAttribute('aria-expanded',open)
  toggle.innerHTML = icon(open ? 'X' : 'Menu')
}
toggle.onclick = () => menu(!nav.classList.contains('open'))
document.addEventListener('click',e => {
  if (nav.classList.contains('open') && !e.composedPath().includes(toggle)) menu(false)
})
document.addEventListener('keydown',e => {
  if (e.key==='Escape' && nav.classList.contains('open')) {menu(false);toggle.focus()}
})

const features = tr([
  ['Kalender','CalendarDays','#e1f2ff','Se hva dagen har å by på.','Legg inn avtaler én gang, også de som gjentar seg. Se din egen plan og det dere gjør sammen, og få avtalene inn i kalenderen på mobilen.','Onsdag 12. mai',[
    ['Coffee','peach','Kaffe med Jonas','10:00 · Fuglen'],
    ['Dumbbell','purple','Styrketrening','16:00 · Treningssenteret'],
    ['Cake','mint','Bursdag hos Sara','19:30 · Ta med kake']]],
  ['Middager','CookingPot','#ffedd8','Hva blir det til middag?','Velg en favoritt eller finn en ny oppskrift. Juster antall porsjoner og legg ingrediensene rett på handlelisten.','Ukemeny',[
    ['Salad','mint','Mandag','Pastasalat med pesto'],
    ['CookingPot','cyan','Tirsdag','Kremet fiskesuppe'],
    ['Taco','peach','Onsdag','Taco med lime']]],
  ['Handlelister','ShoppingBasket','#def7e9','Husk alt på én tur.','Samle ukas innkjøp på en liste. Del den hjemme, så kan den som er nærmest butikken se hva som mangler.','På butikken',[
    ['CircleCheck','mint','Tortillalefser','1 pakke'],
    ['CircleCheck','mint','Tomater','4 stk.'],
    ['Circle','cyan','Lime','2 stk.']]],
  ['Oppgaver','ListChecks','#eee9ff','Ut av hodet, inn i planen.','Sett frister og velg hvem som gjør hva. Du får en påminnelse når det nærmer seg. Med Pluss kan oppgavene gå på rundgang.','Denne uka',[
    ['Package','cyan','Hente pakke','Ida · I dag'],
    ['Leaf','mint','Vanne plantene','Jonas · Torsdag'],
    ['PawPrint','peach','Gå tur med Balder','Ida · Hver fredag']]],
  ['Chat','MessageCircle','#fff2c7','Hold praten nær planene.','Avtal detaljene i en gruppe eller send en privat melding. Fest viktige beskjeder på forsiden så alle hjemme får dem med seg.','Lørdagsklubben',[
    ['Sara','','Sara','Skal vi ta en tur på lørdag?'],
    ['Jonas','','Jonas','Ja! Jeg tar med kaffe.'],
    ['Ida','','Ida','Da baker jeg boller!']]],
  ['EvryDay AI','Sparkles','#2a2141','Én beskjed. Tre ting på plass.','Skriv det du vil huske, eller ta bilde av en invitasjon med EvryDay Scan. Du velger selv hvilke forslag som skal inn i kalenderen, oppgavene og handlelisten.','Stemmer dette?',[
    ['CalendarDays','purple','Piknik','Lørdag kl. 13:00'],
    ['CircleCheck','cyan','Pakke pledd','Lørdag kl. 12:00'],
    ['ShoppingBasket','mint','Jordbær og saft','Handleliste']]],
  ['Beredskap','ShieldCheck','#e0ebf5','Klar for en uke hjemme.','Se hvor mye mat og vann dere trenger, og finn veien til nærmeste tilfluktsrom. Med Pluss holder dere styr på lageret, lager en plan og får beskjed når noe bør brukes.','Dere klarer 5 av 7 døgn',[
    ['Droplet','cyan','Vann','60 av 80 liter'],
    ['Package','peach','Makrell i tomat','Bruk innen 12. juni'],
    ['MapPin','mint','Nærmeste tilfluktsrom','650 meter unna']]]
])
const groups = tr([
 ['Bare meg','UserRound','Din dag, på din måte.','Start med dine egne avtaler, oppgaver og måltider. Velg snarveiene du bruker mest. Hvis du vil dele med noen senere, beholder du det du har lagt inn.',['Dumbbell','Styrketrening kl. 16'],['Package','Hent pakken på vei hjem'],0],
 ['Partneren min','Heart','Én handler, én lager mat.','Planlegg middager for to med en felles handleliste. Med Premium kan dere også få forslag til ukemeny og velge hvem som handler og lager mat.',['ShoppingBasket','Jonas handler på vei hjem'],['CookingPot','Ida lager taco kl. 18'],1],
 ['Familien','House','Hvem henter på trening?','Avtal henting i kalenderen med Pluss. Når en tur mangler sjåfør, kan den som har tid trykke «Jeg tar den». Med Premium kan to hjem dele en samværsplan.',['Volleyball','Fotballtrening kl. 17'],['MapPin','Jonas henter kl. 18'],0],
 ['En gruppe','Users','Hyttetur eller kollektiv?','Gi vennegjengen, laget eller kollektivet en egen gruppe. Chat er gratis. Med Pluss kan dere dele kalender, oppgaver og handlelister uten å blande dem med planene hjemme.',['CalendarDays','Avreise fredag kl. 17'],['ShoppingBasket','Sara kjøper inn til frokost'],4]
])
function tile(name,tone) {
  if(name==='Taco') return '<span class="tile taco"></span>'
  if(['Sara','Jonas','Ida'].includes(name)) return `<span class="tile avatar ${name.toLowerCase()}"></span>`
  return `<span class="tile ${tone}">${icon(name)}</span>`
}
function choices(id, items, render) {
  const container = $(id)
  if(items) container.innerHTML=items.map(([label,name],i)=>`<button data-key="${i}">${icon(name)}${label}${id==='#groups'?icon('ChevronRight'):''}</button>`).join('')
  const buttons=all('button',container)
  function select(index) {
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
    render(index)
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i))
  if(id==='#features') container.prepend(buttons[5])
  select(id==='#features'?5:0)
  return select
}
const selectFeature=choices('#features',features,i=>{
  const [,,color,title,text,heading,rows]=features[i]
  $('.feature').style.setProperty('--tint',color)
  const ai=i===5, food=i===1||i===2, link=i===4?'#for-hvem':i===6?'#priser':''
  $('.feature').classList.toggle('ai',ai)
  const action = tr(ai ? 'Prøv eksempelet' : food ? 'Prøv middagsdemoen' : i===4?'Se hvordan grupper fungerer':i===6?'Se hva som er gratis':'Prøv EvryDay AI')
  const control = link?`<a href="${link}" class="link"${i===4?' data-group':''}>${action} ${icon('ArrowRight')}</a>`:`<button class="link" data-demo="${food?'meal':'ai'}">${action} ${icon('ArrowRight')}</button>`
  $('.feature').innerHTML=`<div class="appear"><h3>${title}</h3><p>${text}</p>${control}</div>
    <div class="preview appear">${ai?'<blockquote>'+(isEnglish?'“':'«')+tr('Piknik lørdag kl. 13. Minn meg på å pakke pledd kl. 12 og kjøp jordbær og saft.')+(isEnglish?'”':'»')+'</blockquote>':''}<b>${heading}</b>${rows.map(([name,tone,label,desc])=>`<div>${tile(name,tone)}<span>${label}<small>${desc}</small></span></div>`).join('')}</div>`
})
const selectGroup=choices('#groups',groups,i=>{
  const [,,title,text,a,b,feature]=groups[i]
  $('.example').innerHTML=`<div class="appear"><h3>${title}</h3><p>${text}</p><ul class="sample">${[a,b].map(([name,label],j)=>`<li>${tile(name,j?'peach':'mint')}${label}</li>`).join('')}</ul>
    <a href="#funksjoner" class="link">${tr('Utforsk')} ${features[feature][0].toLowerCase()} ${icon('ArrowRight')}</a></div>`
  $('.example a').onclick=()=>selectFeature(feature)
})

const plans=tr([
  ['Gratis',0,0,['Kalender og oppgaver','Middager og handlelister','Chat og grupper','Spill, læring og fargebøker','Bli med i andres turplaner','Tilfluktsrom og farevarsler','5 forsøk med AI og 5 med Scan']],
  ['Pluss',59,549,['Alt i Gratis','Felles kalender og lister i grupper','Oppgaver på rundgang','Henting og kjøring','Widgeter, nedtellinger og været','Beredskap: lageret, planen og varsler','AI og Scan 10 ganger i måneden']],
  ['Premium',69,599,['Alt i Pluss','Forslag til ukemeny, innkjøp og kjøring','Lag turplaner og del utgifter','Samvær mellom to hjem','Regningene på ett sted','Matdagbok med uken samlet','Bestill varer hos Oda','Få beskjed når du må gå til bussen','AI og Scan opptil 300 ganger i måneden']]
])
const kroner=n=>isEnglish?'NOK '+n:n+' kr'
choices('#period',null,annual=>{
  $('.plans').innerHTML=plans.map(([title,month,year,list],i)=>`<article>
    <h3>${title}</h3><div class="price">${kroner(annual?year:month)} <span>/ ${tr(annual?'år':'måned')}</span></div>
    <small>${i===0?tr('Ingen tidsbegrensning'):annual?(isEnglish?`Save ${kroner(month*12-year)} a year`:`Spar ${kroner(month*12-year)} i året`):tr(i===2?'Prøv gratis i 30 dager':'For alle i hjemmet')}</small>
    ${i===2?`<p class="launch">${tr('Lanseringspris. Dere beholder den så lenge abonnementet løper.')}</p>`:''}
    <ul>${list.map(l=>`<li>${icon('Check')}${l}</li>`).join('')}</ul>
    <button class="primary" data-join>${tr('Få beskjed')} ${icon('ArrowUpRight')}</button></article>`).join('')
})

const comparison = tr([
  ['Bilder','250','2 500','10 000'],
  ['Lagringsplass','250 MB','1,5 GB','5 GB'],
  ['Smarte forslag','3 totalt','3 per måned','Hele måneden'],
  ['Gjentatte avtaler','Hver eller annenhver uke','Alle','Alle'],
  ['Gruppechat','Ja','Ja','Ja'],
  ['Spill, læring og fargebøker','Ja','Ja','Ja'],
  ['Planlegging i grupper','Nei','Ja','Ja'],
  ['Været på forsiden','Nei','Ja','Ja'],
  ['Tilfluktsrom og farevarsler','Ja','Ja','Ja'],
  ['Beredskapslager og plan','Nei','Ja','Ja'],
  ['Økonomi med regninger','Nei','Nei','Ja'],
  ['Matdagbok: bilde av maten','5 totalt','5 totalt','150 per måned'],
  ['Matdagbok: uken samlet','Nei','Nei','Ja'],
  ['Varsler om reiser','Nei','Nei','Ja'],
  ['Dele posisjon','Nei','Nei','Ja'],
  ['Samvær mellom to hjem','Nei','Nei','Ja']
])
$('.compare tbody').innerHTML=comparison.map(([label,...cells])=>`<tr><th scope="row">${label}</th>${cells.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')

const demo = $('#demo'), join = $('#join')
for (const dialog of [demo,join]) {
  $('.close',dialog).onclick=()=>dialog.close()
  dialog.onclick=e=>{
    if(e.target!==dialog) return
    const {left,top,right,bottom}=dialog.getBoundingClientRect()
    if(e.clientX<left || e.clientX>right || e.clientY<top || e.clientY>bottom) dialog.close()
  }
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-join]')) {
    if(demo.open) demo.close()
    join.showModal()
    if(!joined && location.protocol!=='file:') $('#email').focus()
  }
  if(e.target.closest('[data-group]')) selectGroup(3)
  const opener=e.target.closest('[data-demo]')
  if(opener){
    checked.clear()
    if(opener.dataset.demo==='meal') renderDemo(0)
    else aiDemo()
    if(!demo.open) demo.showModal()
  }
})
const checked=new Set()
const goods=tr(['Tortillalefser','Kjøttdeig','Tomater','Lime','Koriander','Avokado'])
const steps=tr([
  ['Velg middag','Onsdag er ledig i ukemenyen. Hva med taco i kveld?','Velg taco til onsdag'],
  ['Taco står på menyen','Ta med ingrediensene til butikken.','Legg 6 varer på handlelisten'],
  ['Handleliste','Trykk på varene du har lagt i kurven.','Fullfør demoen'],
  ['Middagen er planlagt!','Nå har du prøvd veien fra middagsidé til handleliste. Vil du ha beskjed når appen er klar?','Få beskjed ved lansering']
])
function renderDemo(index){
  const [title,text,label]=steps[index]
  const content=$('#demo-content')
  const views=[
    `<div class="dish"></div><div class="checkrow">${tr('Taco med lime')} <small>${tr('25 min · 2 porsjoner')}</small></div>`,
    `<div class="checkrow">${tile('CalendarCheck','mint')}<div>${tr('Onsdag 12. mai')}<small>${tr('Taco med lime · 2 porsjoner')}</small></div></div><div class="checkrow"><div>${tr('Ingredienser')}<small>${goods.join(', ').toLowerCase()}</small></div></div>`,
    goods.map((g,i)=>`<button class="checkrow" data-item="${i}">${g}</button>`).join(''),
    ''
  ]
  content.innerHTML=`<div class="appear"><div class="demo-step">Demo · ${index+1} ${tr('av')} 4</div>
    ${index===3?'<img class="sun" src="assets/sun.svg" alt="">':''}
    <h2 tabindex="-1" id="demo-title">${title}</h2><p>${text}</p>
    ${index<3?`<div class="activity">${views[index]}</div>`:''}
    <button class="primary" ${index===3?'data-join':''}>${label}${icon(index===3?'Bell':'ArrowRight')}</button>
    ${index?`<button class="back">${icon('ArrowLeft')}${tr(index===3?'Prøv igjen':'Tilbake')}</button>`:''}</div>`
  if(index<3) $('.primary',content).onclick=()=>renderDemo(index+1)
  if(index) $('.back',content).onclick=()=>{
    if(index===3) checked.clear()
    renderDemo(index===3?0:index-1)
  }
  if(index===2){
    const items=all('[data-item]',content)
    const update=()=>{
      items.forEach((el,i)=>{
        const done=checked.has(i)
        el.setAttribute('aria-pressed',done)
        el.innerHTML=goods[i]+icon(done?'CircleCheck':'Circle')
      })
      $('#demo-title').textContent=checked.size===goods.length?tr('Alt i kurven!'):`${tr('Handleliste')} · ${checked.size} ${tr('av')} 6`
    }
    items.forEach((el,i)=>el.onclick=()=>{if(checked.has(i))checked.delete(i);else checked.add(i);update()})
    update()
  }
  demo.scrollTop=0
  if(demo.open) $('#demo-title').focus({preventScroll:true})
}

let joined=false
// Påmeldingen går til Supabase (supabase/venteliste/01-venteliste.sql). Nøkkelen er offentlig og kan bare legge til adresser.
// På den lokale serveren går den til testdatabasen i server.mjs.
const local=['127.0.0.1','localhost'].includes(location.hostname)
async function signUp(email){
  const [url,headers,body]=local
    ? ['/api/waitlist',{},{email}]
    : ['https://wvnvtecievgxxyghsibr.supabase.co/rest/v1/rpc/waitlist_join',{apikey:'sb_publishable_0aK8_ri-MqydQfWCNhxhKA_dPFoX2yr'},{p_email:email}]
  const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)})
  if(response.ok) return
  const {hint}=await response.json().catch(()=>({}))
  throw Error(hint)
}
const form=$('#join form')
if(location.protocol==='file:'){
  form.innerHTML=`<a class="primary" href="mailto:hey@evrydayapp.com?subject=EvryDay&body=${encodeURIComponent(tr('Hei! Jeg vil gjerne ha beskjed når EvryDay lanseres.'))}">${tr('Åpne e-postappen')}</a><small>${tr('Send forespørselen til hey@evrydayapp.com for å be om beskjed.')}</small>`
}
form.onsubmit=async e=>{
  e.preventDefault()
  const submit=$('button',form)
  submit.disabled=true
  $('#error').textContent=''
  try{
    await signUp($('#email').value.trim())
    joined=true
    $('#join-title').textContent=tr('Du står på listen!')
    $('#join p').textContent=tr('Takk for interessen. Vi gir deg beskjed når EvryDay er klar for nedlasting.')
    form.innerHTML=`<button type="button" class="primary">${tr('Lukk')}</button>`
    $('button',form).onclick=()=>join.close()
    if(join.open) $('button',form).focus()
  }catch(error){
    $('#error').textContent=tr({
      bad_email:'Sjekk at e-postadressen er riktig skrevet.',
      slow_down:'Det har kommet mange påmeldinger herfra. Prøv igjen om en time, eller skriv til hey@evrydayapp.com.'
    }[error.message]||'Vi fikk ikke lagret adressen. Prøv igjen eller skriv til hey@evrydayapp.com.')
    submit.disabled=false
  }
}
all('[data-feature]').forEach(el=>el.onclick=()=>selectFeature(Number(el.dataset.feature)))

// Lokale, forhåndsskrevne eksempler. Ingen forespørsler til appen eller KI-tjenester.
const scenarios = tr([
  ['Piknik','Piknik lørdag kl. 13. Minn meg på å pakke pledd kl. 12 og kjøp jordbær og saft.',features[5][6]],
  ['Hyttetur','Avreise fredag kl. 17. Husk å hente nøkkelen torsdag og kjøp kaffe og ved.',[
    ['CalendarDays','purple','Avreise til hytta','Fredag kl. 17:00'],
    ['CircleCheck','cyan','Hente nøkkelen','Torsdag'],
    ['ShoppingBasket','mint','Kaffe og ved','Handleliste']]],
  ['Trening','Yoga på tirsdag kl. 8. Minn meg på å pakke treningsbagen mandag kveld.',[
    ['CalendarDays','purple','Yoga','Tirsdag kl. 08:00'],
    ['CircleCheck','cyan','Pakke treningsbagen','Mandag kveld']]]
])
function aiDemo(step=0,example=0,selected=new Set(scenarios[example][2].map((_,i)=>i))){
  const content=$('#demo-content')
  const [,message,rows]=scenarios[example]
  const title=tr(['Hva skal jeg sette opp?', 'Stemmer dette?', 'Planen er klar!'][step])
  const subtitle=tr(['Velg en beskjed og se hva EvryDay AI kan foreslå.', 'Trykk på det du vil ta bort før du godkjenner.', 'Dette valgte du å legge til i demoen.'][step])
  const options=scenarios.map(([name],i)=>`<button data-case="${i}" aria-pressed="${example===i}">${name}</button>`).join('')
  const results=rows.map(([name,tone,item,detail],i)=>{
    const row=tile(name,tone)+`<span>${item}<small>${detail}</small></span>`
    if(step===2)return selected.has(i)?`<div class="checkrow">${row}</div>`:''
    return `<button class="checkrow proposal" data-suggestion="${i}">${row}<span></span></button>`
  }).join('')
  content.innerHTML=`<div class="appear">
    <div class="demo-step">${icon('Sparkles')} EvryDay AI · Demo ${step+1} ${tr('av')} 3</div>
    <h2 id="demo-title" tabindex="-1">${title}</h2><p>${subtitle}</p>
    ${step===0?`<div class="scenarios">${options}</div><blockquote aria-live="polite">${message}</blockquote>`:`<div class="activity">${results}</div>`}
    <button class="primary" ${step===2?'data-join':''}>${tr(step===2?'Få beskjed ved lansering':'Se forslag')} ${icon(step===2?'Bell':'ArrowRight')}</button>
    ${step===0?`<small>${tr('Demoen bruker ferdige eksempler.')}</small>`:`<button class="back">${icon('ArrowLeft')}${tr(step===2?'Prøv igjen':'Tilbake')}</button>`}
    ${step!==1?'<button class="link other-demo" data-demo="meal">'+tr('Prøv middagsdemoen')+' '+icon('ArrowRight')+'</button>':''}
  </div>`
  const next=$('.primary',content)
  if(step===0){
    all('[data-case]',content).forEach((b,i)=>b.onclick=()=>{
      example=i
      selected=new Set(scenarios[i][2].map((_,j)=>j))
      $('blockquote',content).textContent=scenarios[i][1]
      all('[data-case]',content).forEach((x,j)=>x.setAttribute('aria-pressed',i===j))
    })
    next.onclick=()=>aiDemo(1,example,selected)
  }
  if(step===1){
    const buttons=all('.proposal',content)
    function update(){
      buttons.forEach((b,i)=>{
        b.setAttribute('aria-pressed',selected.has(i))
        b.lastElementChild.innerHTML=icon(selected.has(i)?'CircleCheck':'Circle')
      })
      next.disabled=!selected.size
      next.textContent=tr(['Velg minst ett forslag','Legg til én ting','Legg til 2 ting','Legg til 3 ting'][selected.size])
    }
    buttons.forEach((b,i)=>b.onclick=()=>{
      if(selected.has(i))selected.delete(i)
      else selected.add(i)
      update()
    })
    update()
    next.onclick=()=>aiDemo(2,example,selected)
  }
  if(step) $('.back',content).onclick=()=>step===2?aiDemo():aiDemo(0,example,selected)
  demo.scrollTop=0
  if(demo.open)$('#demo-title').focus({preventScroll:true})
}
