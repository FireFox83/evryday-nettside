// Velger språk: norsk på /, engelsk på /en. Valget huskes på samme måte som på dagens nettside.
// Besøkende uten norsk i nettleseren sendes til /en, men bare fra forsiden, og bare til de selv velger noe annet.
(()=>{
  try{
    const chosen=new URLSearchParams(location.search).get('lang')
    if(chosen==='nb'||chosen==='en') localStorage.setItem('lang',chosen)
    if(document.documentElement.lang==='en') return
    const saved=localStorage.getItem('lang')
    if(saved==='nb'||/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent)) return
    const norwegian=(navigator.languages?.length?navigator.languages:[navigator.language||'']).some(l=>/^(nb|nn|no)(-|$)/i.test(l))
    if(location.protocol!=='file:' && (saved==='en'||!norwegian)) location.replace('/en'+location.hash)
  }catch{}
})()
