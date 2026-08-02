// Simple client-side script to handle the VIP form
document.addEventListener('DOMContentLoaded',function(){
  const form = document.getElementById('vip-form');
  const confirmation = document.getElementById('confirmation');
  const summary = document.getElementById('order-summary');

  if(form){
    // prefill show if query param present
    const params = new URLSearchParams(window.location.search);
    if(params.get('show')){
      const showSelect = document.getElementById('show');
      if(showSelect) showSelect.value = params.get('show');
    }

    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(!form.checkValidity()){
        form.reportValidity();
        return;
      }
      const data = {
        name:form.name.value,
        email:form.email.value,
        show:form.show.value,
        ticketType:form.ticketType.value,
        quantity:form.quantity.value
      };
      // simulate server processing
      localStorage.setItem('latestAdeleOrder',JSON.stringify(data));
      form.hidden = true;
      confirmation.hidden = false;
      summary.innerText = `${data.quantity} x ${data.ticketType.toUpperCase()} tickets for ${data.show.toUpperCase()}\nPurchaser: ${data.name} (${data.email})`;

      // scroll to confirmation
      confirmation.scrollIntoView({behavior:'smooth'});
    });
  }

  // show a short message on home if an order was just placed
  if(window.location.pathname === '/' || window.location.pathname.endsWith('index.html')){
    const last = localStorage.getItem('latestAdeleOrder');
    if(last){
      const parsed = JSON.parse(last);
      const msg = document.createElement('div');
      msg.className = 'confirmation';
      msg.innerHTML = `<strong>Order saved:</strong> ${parsed.quantity} x ${parsed.ticketType} — ${parsed.show}`;
      const main = document.querySelector('main');
      if(main) main.prepend(msg);
      // clear after showing once
      localStorage.removeItem('latestAdeleOrder');
    }
  }
});
