const projects = [
 {title:'Health Insurance Quotation Portal',type:'Insurance',description:'Health plan selection, eligibility validation and premium calculations based on demographics and medical data.',detail:'Developed PL/SQL underwriting rules, age-based pricing and interactive APEX forms for the quotation workflow.'},
 {title:'Life Insurance Quotation Portal',type:'Insurance',description:'Life insurance quotations based on age, coverage amount and policy terms.',detail:'Implemented pricing logic for age bands, sum assured and policy duration, with eligibility validation aligned to underwriting guidelines.'},
 {title:'Salvage Vehicle Auction Platform',type:'Auctions',description:'Vehicle listings, online auctions and bid tracking in one Oracle APEX platform.',detail:'Built auction browsing and bidding workflows, registration, OTP verification, account management and bidding history.'},
 {title:'Workshop Management Platform',type:'Operations',description:'A repair workflow connecting insurance operations and vehicle workshops.',detail:'Repair orders bring together claim and policy information, documents, parts, labor, costs and repair status tracking.'},
 {title:'Leave Management Workflow',type:'Internal tools',description:'Employee leave requests and manager approval workflows built with Oracle APEX.',detail:'Automated the leave-request process to reduce manual approval work, using backend PL/SQL and APEX workflows.'}
];
const list = document.querySelector('#project-list');
const reducedMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function icon(){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('icon');
 const path=document.createElementNS(svg.namespaceURI,'path');
 path.setAttribute('d','M5 19L19 5M5 5h14v14');svg.append(path);return svg;
}
function textElement(tag,text,className){const el=document.createElement(tag);el.textContent=text;if(className)el.className=className;return el;}
const projectDialog=document.querySelector('#project-dialog');
const dialogOrigins=new WeakMap();
function showDialog(dialog){
 dialogOrigins.set(dialog,{x:window.scrollX,y:window.scrollY,trigger:document.activeElement});
 dialog.showModal();
}
function openProject(project){
 projectDialog.querySelector('#project-title').textContent=project.title;
 projectDialog.querySelector('.project-category').textContent=project.type+' / Oracle APEX';
 projectDialog.querySelector('.project-description').textContent=project.description;
 projectDialog.querySelector('.project-contribution').textContent=project.detail;
 showDialog(projectDialog);projectDialog.scrollTop=0;
}
projects.forEach((project,index)=>{
 const row=document.createElement('button');row.type='button';row.className='project-row';row.setAttribute('aria-haspopup','dialog');row.setAttribute('aria-controls','project-dialog');
 row.append(textElement('span',String(index+2).padStart(2,'0')+' / '+project.type,'eyebrow accent'),textElement('span',project.title,'project-name'),textElement('span',project.description,'project-summary'),icon());
 row.addEventListener('click',()=>openProject(project));list.append(row);
});
const motor={title:'Motor & Travel Quotation Portal',type:'Insurance',description:'A unified quotation platform for vehicle details, trip information and dynamic premium calculations, with real-time validation.',detail:'Implemented quotation workflows and PL/SQL business rules for vehicle risk classification, driver profiling and travel pricing, with interactive forms and underwriting validation.'};
document.querySelector('#motor-trigger').addEventListener('click',event=>{event.preventDefault();openProject(motor);});
const closing=new WeakSet();
function closeDialog(dialog){
 if(!dialog.open||closing.has(dialog))return;
 if(reducedMotion()){dialog.close();return;}
 closing.add(dialog);
 dialog.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(12px)'}],{duration:150,easing:'ease-in',fill:'forwards'}).finished.finally(()=>{
  dialog.close();dialog.getAnimations().forEach(animation=>animation.cancel());closing.delete(dialog);
 });
}
projectDialog.addEventListener('close',()=>{
 const origin=dialogOrigins.get(projectDialog);if(!origin)return;
 origin.trigger?.focus({preventScroll:true});
 window.scrollTo({left:origin.x,top:origin.y,behavior:'instant'});
});
projectDialog.querySelector('.close-dialog').addEventListener('click',()=>closeDialog(projectDialog));
projectDialog.addEventListener('cancel',event=>{event.preventDefault();closeDialog(projectDialog);});
let backdropDown=false;
projectDialog.addEventListener('pointerdown',event=>{backdropDown=event.target===projectDialog;});
projectDialog.addEventListener('click',event=>{if(backdropDown&&event.target===projectDialog){const box=projectDialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeDialog(projectDialog);}backdropDown=false;});
// Progressive enhancement: content remains visible without IntersectionObserver.
if('IntersectionObserver' in window&&!reducedMotion()){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');observer.unobserve(entry.target);}}),{threshold:0.08});
 document.querySelectorAll('main>section,.project-row').forEach(el=>{el.classList.add('reveal-target','reveal-pending');observer.observe(el);});
}
document.querySelector('#year').textContent=new Date().getFullYear();
