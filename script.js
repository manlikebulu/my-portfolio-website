const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value;
    status.textContent = 'Thanks, ' + name + ' — message captured. (Connect a backend or form service to receive these by email.)';
    form.reset();
  });
