const form=document.getElementById('bookingForm');
if(document.getElementById('year')) document.getElementById('year').textContent=new Date().getFullYear();
const dateInput=document.getElementById('date');
if(dateInput){const now=new Date();dateInput.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);}
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{const s=document.getElementById('service');if(s)s.value=link.dataset.service;}));

const marketWrap=document.getElementById('marketFormWrap');
let marketMode='buy';
document.querySelectorAll('[data-market]').forEach(btn=>btn.addEventListener('click',()=>{marketMode=btn.dataset.market;if(marketWrap)marketWrap.classList.add('active');const title=document.getElementById('marketFormTitle');if(title)title.textContent=marketMode==='buy'?'Find a refurbished or pre-owned device':'Request a selling / exchange quote';const subject=document.getElementById('marketEmailSubject');if(subject)subject.value=marketMode==='buy'?'IT Support 24 - Buy Device Enquiry':'IT Support 24 - Sell / Exchange Device Enquiry';const condition=document.querySelector('[name="condition"]');if(condition){condition.innerHTML=marketMode==='buy'?'<option value="">Select preference</option><option>Refurbished</option><option>Pre-owned / Used</option><option>Any, based on budget</option>':'<option value="">Select condition</option><option>Like new</option><option>Good working condition</option><option>Needs repair</option><option>Not sure</option>';}const sellFields=document.getElementById('sellOnlyFields');if(sellFields){sellFields.hidden=marketMode!=='sell';['sellModel','serialNumber','address','devicePhotos'].forEach(n=>{const el=marketForm.elements[n];if(el)el.required=marketMode==='sell' && n!=='devicePhotos';});}marketWrap.scrollIntoView({behavior:'smooth',block:'center'});}));
const photoInput=document.getElementById('devicePhotos');
if(photoInput)photoInput.addEventListener('change',()=>{const names=[...photoInput.files].map(f=>f.name);const out=document.getElementById('photoNames');if(out)out.textContent=names.length?'Selected photos: '+names.join(', '):'No photos selected.';});
const marketForm=document.getElementById('marketForm');
if(marketForm)marketForm.addEventListener('submit',e=>{if(!marketForm.reportValidity()){e.preventDefault();return;}const status=document.getElementById('marketStatus');if(status)status.textContent='Submitting your enquiry by email. Please wait...';});
if(form)form.addEventListener('submit',e=>{if(!form.reportValidity()){e.preventDefault();return;}const status=document.getElementById('formStatus');if(status)status.textContent='Sending your service request by email. Please wait...';});
