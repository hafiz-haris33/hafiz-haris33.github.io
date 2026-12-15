const $=q=>document.querySelector(q), dialog=$('dialog'),menu=$('#menu'),nav=$('nav'),theme=$('#theme')
function mode(light){
 document.documentElement.classList.toggle('light',light)
 theme.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24">'+(light?'<path d="M21 13A9 9 0 1 1 11 3A8 8 0 0 0 21 13Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.5 6.5M19 5L17.5 6.5M5 19L6.5 17.5M19 19L17.5 17.5"/>')+'</svg>'
}
mode(localStorage.harisPaper!=='dark')
theme.onclick=()=>{let l=!document.documentElement.classList.contains('light');mode(l);localStorage.harisPaper=l?'light':'dark'}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('show'))
nav.onclick=()=>{nav.classList.remove('show');menu.setAttribute('aria-expanded',false)}
function current(){let a=[...nav.children];a.forEach(el=>el.classList.remove('active'));(innerHeight+scrollY>=document.body.offsetHeight-5?a.at(-1):a.filter(el=>$(el.hash).getBoundingClientRect().top<145).pop()||a[0]).classList.add('active')}
onscroll=current;current()
function modal(html){$('#body').innerHTML=html;$('#body h2').id='detail-title';dialog.showModal();dialog.scrollTop=0}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
let cat='All',expanded=false
function render(){
 const list=projects.filter(p=>cat==='All'||p[1]===cat),grid=$('#grid'),more=$('#more')
 grid.replaceChildren()
 list.slice(0,expanded?list.length:3).forEach(([name,type,summary,detail,stack,repo,pic])=>{
 const b=document.createElement('button');b.className='card'
 const survey=pic==='survey', subtitle=survey?'<small>IBM Data Analyst Capstone Project</small>':''
 b.innerHTML='<em>'+type+'</em><div><h3>'+name+'</h3>'+subtitle+'<p>'+summary+'</p></div><span>Details <b>+</b></span>'
 b.onclick=()=>modal('<em>'+type+'</em><h2>'+name+'</h2>'+subtitle+'<p>'+detail+'</p>'+(survey?$('#survey').innerHTML:'')+stack+(repo?'<a class="btn primary" href="https://github.com/hafiz-haris33/'+repo+'" target="_blank" rel="noopener">View on GitHub</a>':''))
 grid.append(b)})
 more.style.display=list.length>3?'flex':'none';more.textContent=expanded?'Show fewer':'Show '+(list.length-3)+' more '+(list.length===4?'project':'projects')
 for(let f of $('#filters').children)f.setAttribute('aria-pressed',f.textContent===cat)
}
for(let label of new Set(['All',...projects.map(p=>p[1])])){let b=document.createElement('button');b.textContent=label;b.onclick=()=>{cat=label;expanded=false;render()};$('#filters').append(b)}
$('#more').onclick=()=>{expanded=!expanded;render();if(!expanded)$('#collection').scrollIntoView()}
$('#total').textContent=projects.length+1;render()
for(let [name,issuer,date,id,img,type] of certificates){
 let b=document.createElement('button');b.innerHTML='<img loading="lazy" src="'+img+'.webp" alt=""><div><em>'+issuer+' · '+date+'</em>'+name+'</div>'
 b.onclick=()=>modal('<h2>'+name+'</h2><img src="'+img+'.webp" alt="'+name+'"><p>Credential ID · '+id+'</p><a class="btn primary" target="_blank" rel="noopener" href="https://coursera.org/verify/'+(type?type+'/':'')+id+'">Verify on Coursera</a>');$('#certs').append(b)
}
$('#count').textContent=certificates.length
const portrait=$('.portrait'), motion=matchMedia('(prefers-reduced-motion: reduce)')
portrait.addEventListener('pointermove', e=>{
 if(motion.matches||e.pointerType!=='mouse')return
 const r=portrait.getBoundingClientRect()
 portrait.style.transform='perspective(1000px) rotateX('+(0.5-(e.clientY-r.top)/r.height)*8+'deg) rotateY('+((e.clientX-r.left)/r.width-.5)*10+'deg)'
})
portrait.onpointerleave=()=>portrait.style.transform=''
if(!motion.matches&&'IntersectionObserver' in window){
 const watch=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});watch.unobserve(e.target)}
 }))
 document.querySelectorAll('.feature,article,#certs,#research').forEach(el=>watch.observe(el))
}

document.querySelectorAll('.credential').forEach(button=>{
 const ml=button.dataset.cert==='ml', title=ml?'Machine Learning Internship':'Data Science & Analytics Internship'
 const issuer=ml?'Digital Empowerment Network':'DevelopersHub Corporation'
 const file=button.dataset.cert+'-internship.png'
 button.onclick=()=>modal('<em>'+issuer+'</em><h2>'+title+'</h2><a href="'+file+'" target="_blank" rel="noopener"><img src="'+file+'" alt="'+title+' certificate from '+issuer+'"></a><p>Certificate preview · Personal identifiers hidden</p>')
})

function viewAward(group,index){
 const [file,name,caption]=group[index]
 const url='recognition/'+file+'.jpg'
 const short=group.length===1
 const controls=short?'':'<button type="button" data-step="-1">Previous</button><span aria-live="polite">'+(index+1)+' of '+group.length+'</span><button type="button" data-step="1">Next</button>'
 const markup='<div class="evidence"><em>'+caption+'</em><h2 id="detail-title">'+name+'</h2><div class="viewer">'+controls+'<a target="_blank" rel="noopener" href="'+url+'">Full size</a></div><a target="_blank" rel="noopener" href="'+url+'"><img src="'+url+'" alt="'+name+' certificate"></a></div>'
 const focused=document.activeElement?.dataset?.step
 if(dialog.open){$('#body').innerHTML=markup;dialog.scrollTop=0}
 else modal(markup)
 const move=step=>viewAward(group,(index+step+group.length)%group.length)
 dialog.querySelectorAll('[data-step]').forEach(b=>{
   b.onclick=()=>move(Number(b.dataset.step))
   if(focused===b.dataset.step)b.focus({preventScroll:true})
 })
 dialog.onkeydown=e=>{
   if(short||e.altKey||e.ctrlKey||e.metaKey)return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 }
}
dialog.addEventListener('close',()=>{dialog.onkeydown=null})
document.querySelectorAll('[data-award]').forEach(button=>{
 const key=button.dataset.award
 const group=awardGroups.find(g=>g.some(item=>item[0]===key))
 button.onclick=()=>viewAward(group,group.findIndex(item=>item[0]===key))
})
