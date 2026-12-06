const form=document.getElementById('bookingForm');
const dateInput=document.getElementById('date');
const today=new Date();
const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
dateInput.min=localToday;
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('service').value=link.dataset.service;}));
form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity()) return;
  const d=Object.fromEntries(new FormData(form).entries());
  const message=`Hello IT Support 24, I want to book an appointment.\n\nName: ${d.name}\nMobile: ${d.phone}\nCustomer type: ${d.customer}\nService: ${d.service}\nPreferred date: ${d.date}\nPreferred time: ${d.time}\nLocation: ${d.location}\nIssue/details: ${d.issue||'Not specified'}\n\nPlease confirm availability and charges.`;
  document.getElementById('formStatus').textContent='WhatsApp is opening with your appointment details. Please press Send in WhatsApp to submit your request.';
  window.open('https://wa.me/917395052192?text='+encodeURIComponent(message),'_blank','noopener');
});
