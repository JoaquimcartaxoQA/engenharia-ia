const menuButton=document.querySelector('.menu-toggle');
const siteNav=document.querySelector('.site-nav');
menuButton.addEventListener('click',()=>{
  const expanded=menuButton.getAttribute('aria-expanded')==='true';
  menuButton.setAttribute('aria-expanded',String(!expanded));
  menuButton.setAttribute('aria-label',expanded?'Abrir menu':'Fechar menu');
  siteNav.classList.toggle('open',!expanded);
});
siteNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  siteNav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu');
}));
document.querySelector('#year').textContent=new Date().getFullYear();
const opportunityForm=document.querySelector('#opportunity-form');
const formResult=document.querySelector('#form-result');
const summaryOutput=document.querySelector('#summary-output');
opportunityForm.addEventListener('submit',event=>{
  event.preventDefault();
  const challenge=opportunityForm.elements.challenge.value.trim();
  const email=opportunityForm.elements.email.value.trim();
  summaryOutput.value=`Oportunidade de IA\n\nDesafio: ${challenge}${email?`\nContato: ${email}`:''}\n\nPróxima conversa: entender contexto, dados disponíveis e critérios de sucesso.`;
  formResult.hidden=false;
  window.open(`https://wa.me/5585997339952?text=${encodeURIComponent(summaryOutput.value)}`,'_blank','noopener');
});
document.querySelector('#copy-summary').addEventListener('click',async event=>{
  const button=event.currentTarget;
  try{await navigator.clipboard.writeText(summaryOutput.value);button.textContent='Resumo copiado';}
  catch{summaryOutput.focus();summaryOutput.select();button.textContent='Selecione e copie o resumo';}
});
const siteHeader=document.querySelector('#site-header');
let lastY=window.scrollY;
window.addEventListener('scroll',()=>{
  const y=window.scrollY;
  if(y>140&&y>lastY+4)siteHeader.classList.add('hidden');
  else if(y<lastY-4||y<=140)siteHeader.classList.remove('hidden');
  lastY=y;
},{passive:true});
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
