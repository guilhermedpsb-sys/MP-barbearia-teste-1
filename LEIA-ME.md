# MP Barbearia — site

## Como rodar
Abra `index.html` no navegador (duplo clique). Sem instalação.
Opcional: `python3 -m http.server 8000` na pasta e acesse http://localhost:8000.

## Arquivos
- `index.html` — estrutura (comentários marcam cada seção da referência)
- `style.css` — visual (cores em `:root`, imagem do hero em `--hero-img`)
- `script.js` — menu mobile, agendamento demonstrativo; dados em `CONFIG`

## O que substituir
- **Imagem do hero:** salve a foto em `assets/hero.jpg` (a imagem remota no CSS é só placeholder).
- **Galeria:** troque os 4 blocos "Foto N" por `<img>` com suas fotos.
- **CONFIG em `script.js`:** serviços e preços (hoje "A definir"), nomes dos barbeiros, dias abertos e horários.
- **Rodapé e selo "Atendimento":** telefone, e-mail, endereço, redes sociais e horários (campos `[EDITAR: ...]`).
- **Logo:** o ícone de tesouras e o texto "MP" são provisórios; use seu logotipo.

## Demonstração x real
O agendamento é **somente demonstrativo**: nada é gravado ou enviado. Para conectar uma agenda real, use `submitBooking()` e `renderSlots()` em `script.js`.
