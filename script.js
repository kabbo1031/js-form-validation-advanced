function validate(){
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value;

  document.getElementById('nameErr').innerText =
    name.length < 3 ? 'Name too short' : '';

  document.getElementById('emailErr').innerText =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Invalid email';

  document.getElementById('passErr').innerText =
    pass.length < 6 ? 'Password must be 6+ chars' : '';
}
