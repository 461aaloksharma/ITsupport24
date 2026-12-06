const form=document.getElementById('bookingForm');
if(document.getElementById('year')) document.getElementById('year').textContent=new Date().getFullYear();
const dateInput=document.getElementById('date');
if(dateInput){const now=new Date();dateInput.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);}
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{const s=document.getElementById('service');if(s)s.value=link.dataset.service;}));
if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=Object.fromEntries(new FormData(form).entries());const msg=`Hello IT Support 24, I want to raise a service request.\n\nName: ${d.name}\nMobile: ${d.phone}\nCustomer type: ${d.customer}\nService: ${d.service}\nLocation: ${d.location}\nPreferred date: ${d.date}\nIssue: ${d.issue||'Not specified'}\n\nPlease confirm availability, partner assignment and charges.`;document.getElementById('formStatus').textContent='WhatsApp is opening. Press Send there to submit your request.';window.open('https://wa.me/917395052192?text='+encodeURIComponent(msg),'_blank','noopener');});
