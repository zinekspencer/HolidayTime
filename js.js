const buttons = document.querySelectorAll('.btn');
let interval = null;

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.btn.active').classList.remove('active');
    btn.classList.add('active');
    load(btn.dataset.code);
  });
});

async function load(code) {
  document.getElementById('name').textContent = 'Načítám...';
  document.getElementById('date').textContent = '';
  clearInterval(interval);

  const res = await fetch(`https://date.nager.at/api/v3/NextPublicHolidays/${code}`);
  const data = await res.json();
  const holiday = data[0];

  document.getElementById('name').textContent = holiday.name;
  document.getElementById('date').textContent = new Date(holiday.date).toLocaleDateString('cs-CZ', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  const target = new Date(holiday.date);

  interval = setInterval(() => {
    const diff = target - new Date();
    if (diff <= 0) { clearInterval(interval); return; }

    document.getElementById('days').textContent    = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById('hours').textContent   = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById('minutes').textContent = Math.floor((diff / 1000 / 60) % 60);
    document.getElementById('seconds').textContent = Math.floor((diff / 1000) % 60);
  }, 1000);
}

load('CZ');