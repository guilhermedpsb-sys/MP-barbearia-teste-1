# MP Barbearia — site

## Como rodar
Abra `index.html` no navegador (duplo clique). Sem instalação.
Opcional: `python3 -m http.server 8000` na pasta e acesse http://localhost:8000.

## Arquivos
- `index.html` — estrutura (comentários marcam cada seção da referência)
- `style.css` — visual (cores em `:root`, imagem do hero em `--hero-img`)
- `script.js` — menu mobile, agendamento demonstrativo; dados em `CONFIG`

## Já preenchido
Logo (`assets/logo.jpg`), WhatsApp, endereço, cidade, Instagram @mpbarbearia2025, horários (seg–sáb 08h–20h, dom até 12h) e mapa do Google.

## Ainda falta
- **Foto do hero:** salve em `assets/hero.jpg` (a imagem remota do CSS é só placeholder).
- **Galeria:** troque os 4 blocos "Foto N" por suas fotos.
- **`CONFIG` em `script.js`:** preços (hoje "A definir"), nomes dos barbeiros e intervalo dos horários.
- **Mapa:** confira o pino; se necessário, troque o `src` do iframe pelo link "Incorporar mapa" do Google Maps.

## Como o agendamento funciona
O botão "Confirmar pelo WhatsApp" abre o WhatsApp da barbearia com a mensagem pronta. A disponibilidade não é checada: a barbearia confirma. Para agenda automática, troque `submitBooking()` em `script.js`.
