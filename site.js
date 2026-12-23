const $=q=>document.querySelector(q),$$=q=>document.querySelectorAll(q)
const pages={home:'Home',about:'About',projects:'Projects',skills:'Skills',experience:'Experience',contact:'Get in touch'}
$('nav').innerHTML=Object.entries(pages).map(([id,title])=>'<a href="#'+id+'">'+title+'</a>').join('')
function route(){
 const id=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'home'
 $$('main>div').forEach(p=>p.hidden=p.id!==id)
 $$('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 $('dialog').close();document.title=pages[id]+' · Saud Sadiq';scrollTo(0,0)
}
onhashchange=route
function theme(light){
 document.documentElement.classList.toggle('light',light)
 $('#theme').textContent=light?'☾':'☼'
 $('#theme').ariaLabel=light?'Use dark theme':'Use light theme'
}
theme(localStorage.theme==='light')
$('#theme').onclick=()=>{theme(!document.documentElement.classList.contains('light'));localStorage.theme=document.documentElement.className}
const repo='https://github.com/SaudMSadiq/'
const more=[
['Web','Course Explorer','JavaScript · HTML/CSS · JSON','I built a course browser that reads a JSON catalog. I generated filter options from the course data so visitors can combine department, level, credit, instructor and semester filters. The demo starts with sample courses already loaded.','#eee','course','Interactive demo'],
['Software','Assignment Manager','JavaScript · Observer pattern','I used the Observer pattern to notify listeners when an assignment changes status. This keeps notifications separate from the code managing assignments.','#c1d5fa','Assignment updated\n↓\nNotify observers','Event flow'],
['Software','Course & assignment models','JavaScript · OOP','I explored two approaches to modeling courses and assignments in JavaScript, using class syntax and constructor functions.','#e6daff','Course { }\n↳ Assignment { }','Model diagram']]
projects.push(...more)
const names={3:'Hollow King',4:'Network programming & simulation',17:'JARVIS'}
for(const i in names)projects[i][1]=names[i]
projects[4][2]='Python · SMTP · Mininet · Wireshark'
projects[4][3]='I built a socket-based SMTP client and tested delivery in Mailpit. For the network experiments I used a four-host topology, measured throughput across a bottleneck and checked that a file transferred over parallel connections could be reassembled correctly.'
projects[17][2]='AI workspace · In development'
projects[16][2]='HTML/CSS · JavaScript · Canvas'
const links={3:'Hollow-King',18:'Mini-Project-2',19:'Mini-Project-3',20:'Mini-Project'}
const stories=[
['A single order search needed to support several optional filters.','I connected the date, employee, payment method and total fields to SQL conditions so staff could narrow their search without leaving the order history page.'],
['Some bird images disappeared even though the species records loaded.','I traced image references back to the data folder and corrected the paths for the missing species.'],
['The initial setup should run once and reject weak account credentials.','I connected controller validation to the setup flow, checked email format and enforced a 12-character minimum alongside common-password checks.'],
['Combat had to work consistently across enemies and levels built by different teammates.','I implemented health and damage handling, enemy detection and a defensive ability, then integrated those systems with level progression using Git.'],
['A faster transfer is only useful if the received file matches the source.','I split a file into two parts, transferred them over separate TCP connections, reassembled them in order and used a byte comparison to check the result.']]
const groups={'Featured projects':[0,1,2,3],'In development':[17],'More projects':[18,4,8,9,10,13,14,15,16,19],'Smaller exercises':[11,12,20]}
const observer=new ResizeObserver(entries=>entries.forEach(e=>{let f=e.target.querySelector('iframe');if(f)f.style.transform='scale('+e.contentRect.width/1440+')'}))
function visual(i){
 const p=projects[i],v=document.createElement('div')
 v.className='visual';v.style.background=p[4]
 let label=p[6],body=''
 if(i===0||i===18){body='<iframe inert tabindex="-1" title="'+p[1]+'" src="'+(i===0?'savor.html':'course.html')+'"></iframe>';observer.observe(v)}
 else if([4,5,17].includes(i))body='<img alt="'+p[1]+'" src="'+p[5]+'">'
 else if(i===1){body='<div class="mock"><strong>Birdwatch Explorer</strong><div>⌕ &nbsp; Search species</div><div>🪶 &nbsp; Eared pitta　　　 ☆</div><div>🪶 &nbsp; Yellow-bellied flowerpecker</div></div>';label='Interface concept'}
 else if(i===2)body='<div class="mock"><strong>☁ iSky</strong><div>Email address</div><div>••••••••••••</div><div class="blue">Create account</div></div>'
 else if(i===3)body='<div class="game">Hollow King</div>'
 else if(i===16)body='<div class="mock" style="background:#10101c;color:white"><strong>Saud Sadiq<span>.</span></strong><p style="font-size:3cqw;color:#ad98ff">Software Engineering Student</p></div>'
 else{v.style.color=i===6?'white':'#171629';body='<pre></pre>'}
 v.innerHTML=body+'<em>'+label+'</em>'
 if(v.querySelector('pre'))v.querySelector('pre').textContent=p[5]
 return v
}
const dialog=$('dialog')
function detail(i){
 const p=projects[i],s=stories[i]
 const a=$('article')
 a.innerHTML='<h2>'+p[1]+'</h2><small>'+p[2]+'</small><p>'+p[3]+'</p>'+(s?'<h3>Challenge</h3><p>'+s[0]+'</p><h3>My approach</h3><p>'+s[1]+'</p>':'')+'<div class="actions">'+(i===18?'<a class="primary" href="course.html">Launch demo ↗</a>':'')+(links[i]?'<a class="outline" target="_blank" href="'+repo+links[i]+'">View repository ↗</a>':'')+'</div>'
 a.querySelector('small').after(visual(i))
 if(i===4)for(let j of [7,5,6]){let h=document.createElement('h3');h.textContent=projects[j][1];a.append(h,visual(j))}
 dialog.showModal();dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function card(i){
 const p=projects[i],b=document.createElement('button')
 b.className='card';b.innerHTML='<div class="info"><span>↗</span><h3>'+p[1]+'</h3><small>'+p[2]+'</small></div>';b.prepend(visual(i));b.onclick=()=>detail(i);return b
}
for(let i of [0,1,2,3,17,18])$('#featured').append(card(i))
let category='All'
const tags={4:'TCP/IP Python Mininet SMTP Wireshark iperf socket file transfer',0:'SQL JavaScript Git',1:'HTML/CSS',2:'FXML',3:'Git Unity C# platformer',9:'Verilog FPGA',13:'Agile Scrum',15:'Agile Scrum'}
function render(){
 let g=$('#gallery');g.replaceChildren()
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',category===b.textContent))
 for(const [name,ids] of Object.entries(groups)){
 let list=ids.filter(i=>($('#query').value.toLowerCase()!=='java'||[2,11,12].includes(i))&&(category==='All'||category===projects[i][0])&&(projects[i].slice(0,4).join(' ')+' '+(tags[i]||'')).toLowerCase().includes($('#query').value.trim().toLowerCase()))
 if(!list.length)continue
 let h=document.createElement('h2'),c=document.createElement('div');h.textContent=name;c.className='cards';list.forEach(i=>c.append(card(i)));g.append(h,c)
 }
 if(!g.children.length)g.textContent='No matches. Try another skill or category.'
}
for(let cat of ['All','Web','Software','Networks','Hardware','Design']){
 let b=document.createElement('button');b.textContent=cat;b.onclick=()=>{category=cat;render()};$('#filters').append(b)
}
$('#query').oninput=render
for(let [name,items] of Object.entries({'Languages':['Java','Python','JavaScript','C#','SQL','HTML/CSS','Verilog'],'Frameworks & tools':['Node.js','Express','Spring Boot','JavaFX','Unity','MySQL','Git','Mininet','Wireshark','Quartus','Jira','Jupyter']})){
 let h=document.createElement('h2'),div=document.createElement('div');div.className='cards';h.textContent=name
 for(let item of items){let b=document.createElement('button');b.className='skill';b.innerHTML='<strong>'+({'JavaScript':'JS','Python':'Py','HTML/CSS':'&lt;/&gt;','Java':'☕','C#':'C#'}[item]||item.slice(0,2))+'</strong>'+item+' ↗';b.onclick=()=>{category='All';$('#query').value=item;render();location.hash='projects'};div.append(b)}
 $('#stack').append(h,div)
}
$('#timeline').innerHTML='<h2>Engineering internships</h2>'+[
['Aug – Sep 2022 · Istanbul, Türkiye','Tulip Technologies','Mechatronic Engineering Intern','I programmed collaborative robots with Universal Robots technology and explored C# and .NET Core.'],
['Jul – Aug 2022 · Riyadh, Saudi Arabia','CGS Group','Engineering Intern','I converted scanned 3D models into editable parts using VX and SolidWorks and ran structural simulations.'],
['Expected June 2028 · London, Ontario','Western University','Bachelor’s degree in Software Engineering',''],
['2023','University of Edinburgh','Certificate of Completion in Data Science',''],
['2022','University of Birmingham','Certificate of Higher Education in Mechatronics and Robotics Engineering','']
].map(([date,title,role,desc],i)=>(i===2?'<h2>Education & certificates</h2>':'')+'<section style="animation-delay:'+i*.09+'s"><small>'+date+'</small><h3>'+title+'</h3><p>'+role+'</p>'+desc+'</section>').join('')
const email='Saud_sadiq@hotmail.com'
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText(email);this.textContent='Copied'}catch{window.prompt('Copy my email',email)}setTimeout(()=>this.textContent='Copy',1800)}
$('form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);location.href='mailto:'+email+'?subject='+encodeURIComponent('Portfolio inquiry from '+f.get('sender'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('sender')+'\n'+f.get('email'))}
$('nav a[href="#projects"]').onclick=()=>{category='All';$('#query').value='';render()}
render();route()

// Prepare a same-origin download before the click to preserve browser user activation.
const resumeLink=$('#resume'), pdfHelp=$('#pdfHelp')
if(!matchMedia('(max-width: 900px)').matches)fetch(resumeLink.href).then(async response=>{
 if(!response.ok)return
 const bytes=await response.arrayBuffer()
 if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')return
 resumeLink.href=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}))
 resumeLink.removeAttribute('target')
}).catch(()=>{}) // The original PDF link remains available.
let helpTimer
resumeLink.addEventListener('click',()=>{
 pdfHelp.hidden=false
 clearTimeout(helpTimer)
 helpTimer=setTimeout(()=>pdfHelp.hidden=true,15000)
})
pdfHelp.querySelector('button').onclick=()=>pdfHelp.hidden=true

// Compact navigation for touch screens
const menuButton=document.createElement('button'),nav=$('header nav')
nav.id='navigation'
menuButton.id='menu'
menuButton.setAttribute('aria-controls',nav.id)
menuButton.innerHTML='<i></i><i></i><i></i>'
$('header').append(menuButton)
function mobileMenu(show){
 nav.classList.toggle('expanded',show)
 menuButton.setAttribute('aria-expanded',String(show))
 menuButton.setAttribute('aria-label',show?'Close menu':'Open menu')
}
mobileMenu(false)
menuButton.onclick=()=>mobileMenu(!nav.classList.contains('expanded'))
nav.addEventListener('click',e=>{if(e.target.closest('a'))mobileMenu(false)})
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menuButton.contains(e.target))mobileMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('expanded')){mobileMenu(false);menuButton.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))mobileMenu(false)})
window.addEventListener('hashchange',()=>mobileMenu(false))
matchMedia('(max-width: 900px)').addEventListener('change',()=>mobileMenu(false))
