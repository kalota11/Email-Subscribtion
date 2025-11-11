function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('msg');
  const form = e.target;

  msg.style.opacity = '1';

  setTimeout(() => {
    msg.style.opacity = '0';
  }, 3000);

  form.reset();
}
