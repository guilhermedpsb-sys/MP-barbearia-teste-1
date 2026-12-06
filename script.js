/* ==========================================================
   MP Barbearia — interações
   >>> TUDO QUE É "DEMO" ESTÁ EM CONFIG. Edite com os dados reais. <<<
   ========================================================== */
const CONFIG = {
  // DEMO: serviços e preços de exemplo — substitua pelos valores reais.
  services: [
    { id: 'corte',  name: 'Corte de cabelo', price: 0, duration: 30 },
    { id: 'barba',  name: 'Barba',           price: 0, duration: 30 },
    { id: 'combo',  name: 'Corte + barba',   price: 0, duration: 60 },
    { id: 'sobr',   name: 'Sobrancelha',     price: 0, duration: 15 },
  ],
  // DEMO: nomes fictícios — substitua pelos barbeiros reais (e adicione foto se quiser).
  barbers: [
    { id: 'b1', name: 'Barbeiro 1' },
    { id: 'b2', name: 'Barbeiro 2' },
    { id: 'b3', name: 'Barbeiro 3' },
  ],
  // Horário real (Instagram): seg–sáb 08h–20h, domingo até 12h. Intervalo de 1h por padrão — ajuste se preferir 30 min.
  openWeekdays: [0, 1, 2, 3, 4, 5, 6],
  slots: ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00'],
  slotsSunday: ['08:00','09:00','10:00','11:00'],
  whatsapp: '5577998553043',
  hoursLabel: 'SEG–SÁB 08h às 20h · DOM até 12h', // texto exibido no selo "Atendimento"
};

const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const $ = (s) => document.querySelector(s);
const brl = (v) => v > 0 ? v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'A definir';

const state = { service: null, barber: null, date: null, time: null };
const today = new Date(); today.setHours(0, 0, 0, 0);
let view = new Date(today.getFullYear(), today.getMonth(), 1);

/* ---------- Menu mobile ---------- */
const toggle = $('#menu-toggle'), nav = $('#main-nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Listas (serviço / barbeiro) ---------- */
function renderOptions(listEl, items, key, build) {
  listEl.innerHTML = '';
  items.forEach((it) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'option'; b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.innerHTML = build(it) + '<span class="radio" aria-hidden="true"></span>';
    b.addEventListener('click', () => {
      state[key] = it;
      listEl.querySelectorAll('.option').forEach((o) => o.setAttribute('aria-checked', String(o === b)));
      update();
    });
    listEl.appendChild(b);
  });
}
renderOptions($('#service-list'), CONFIG.services, 'service', (s) =>
  `<span class="o-main"><span><span class="o-name">${s.name}</span><span class="o-sub">${brl(s.price)}</span></span></span>`);
renderOptions($('#barber-list'), CONFIG.barbers, 'barber', (b) =>
  `<span class="o-main"><span class="avatar" aria-hidden="true">${b.name.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase()}</span><span class="o-name">${b.name}</span></span>`);

/* ---------- Calendário ---------- */
function renderCalendar() {
  const y = view.getFullYear(), m = view.getMonth();
  $('#cal-title').textContent = `${MONTHS[m]} ${y}`;
  $('#cal-prev').disabled = (y === today.getFullYear() && m === today.getMonth());
  const grid = $('#cal-days'); grid.innerHTML = '';
  const first = new Date(y, m, 1).getDay(), total = new Date(y, m + 1, 0).getDate();
  for (let i = 0; i < first; i++) grid.appendChild(document.createElement('span'));
  for (let d = 1; d <= total; d++) {
    const date = new Date(y, m, d);
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'day'; btn.textContent = d;
    btn.disabled = date < today || !CONFIG.openWeekdays.includes(date.getDay());
    btn.setAttribute('aria-pressed', String(!!state.date && +state.date === +date));
    btn.addEventListener('click', () => { state.date = date; state.time = null; renderCalendar(); renderSlots(); update(); });
    grid.appendChild(btn);
  }
}
$('#cal-prev').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); renderCalendar(); });
$('#cal-next').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); renderCalendar(); });

/* ---------- Horários ---------- */
function renderSlots() {
  const box = $('#slots'); box.innerHTML = '';
  if (!state.date) { box.innerHTML = '<p class="muted">Selecione uma data.</p>'; return; }
  // >>> INTEGRAÇÃO FUTURA: para bloquear horários já ocupados, consulte sua agenda aqui
  // e marque como `disabled` os horários de (state.barber, state.date) que não estão livres.
  const now = new Date();
  const list = state.date.getDay() === 0 ? CONFIG.slotsSunday : CONFIG.slots;
  list.forEach((t) => {
    const [h, mi] = t.split(':').map(Number);
    const dt = new Date(state.date); dt.setHours(h, mi);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'slot'; b.textContent = t;
    b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(state.time === t));
    b.disabled = dt < now;
    b.addEventListener('click', () => { state.time = t; renderSlots(); update(); });
    box.appendChild(b);
  });
}

/* ---------- Resumo, etapas e botão ---------- */
function update() {
  const s = state;
  $('#sum-service').textContent = s.service ? s.service.name : '—';
  $('#sum-price').textContent = s.service ? brl(s.service.price) : '';
  $('#sum-barber').textContent = s.barber ? s.barber.name : '—';
  $('#sum-date').textContent = s.date ? s.date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';
  $('#sum-time').textContent = s.time || '—';
  $('#sum-duration').textContent = s.service ? `${s.service.duration} min` : '—';
  $('#sum-total').textContent = s.service ? brl(s.service.price) : 'R$ 0,00';

  const done = [!!s.service, !!s.barber, !!(s.date && s.time)];
  const current = done.indexOf(false) === -1 ? 4 : done.indexOf(false) + 1;
  document.querySelectorAll('.step').forEach((el) => {
    const n = +el.dataset.step;
    el.classList.toggle('is-done', n < current);
    el.classList.toggle('is-current', n === current);
  });
  $('#confirm-btn').disabled = current !== 4;
  if (current !== 4) { $('#form-msg').textContent = ''; $('#form-msg').classList.remove('ok'); }
}

/* ---------- Confirmação: abre o WhatsApp da barbearia com a mensagem pronta ---------- */
// A disponibilidade não é verificada aqui; a barbearia confirma o horário pelo WhatsApp.
// >>> Para uma agenda automática (Google Agenda, API própria), troque esta função por um fetch().
function submitBooking(d) {
  const texto = `Olá, MP Barbearia! Gostaria de agendar:\n` +
    `• Serviço: ${d.servico}\n• Barbeiro: ${d.barbeiro}\n• Data: ${d.data}\n• Horário: ${d.horario}\n` +
    `Pode confirmar?`;
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank', 'noopener');
}
$('#confirm-btn').addEventListener('click', () => {
  const s = state;
  submitBooking({ servico: s.service.name, barbeiro: s.barber.name, data: $('#sum-date').textContent, horario: s.time });
  const msg = $('#form-msg'); msg.classList.add('ok');
  msg.textContent = 'Abrimos o WhatsApp com seu pedido. O horário só está garantido após a confirmação da barbearia.';
});

/* ---------- Início ---------- */
$('#hours-text').textContent = CONFIG.hoursLabel;
$('#year').textContent = new Date().getFullYear();
renderCalendar(); update();
