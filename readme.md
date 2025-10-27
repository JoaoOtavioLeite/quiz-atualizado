# Quiz Interativo — Validação e Controle

Pequena aplicação web que valida um formulário de quiz no lado do cliente, fornece feedback por pergunta e calcula a pontuação final.

Arquivos
- [index.html](index.html) — estrutura do formulário e IDs usados.
- [javscript.js](javscript.js) — lógica de validação, avaliação e feedback. Principais símbolos: [`form`](javscript.js), [`resultadoEl`](javscript.js), [`resetBtn`](javscript.js), [`normalize`](javscript.js), [`setErro`](javscript.js), [`clearErro`](javscript.js).
- [styles.css](styles.css) — estilos e estados visuais.

Como executar
1. Abra [index.html](index.html) no navegador (duplo-clique) ou sirva o diretório:
   - Python: `python -m http.server 8000`
   - Node (http-server): `npx http-server .`
2. Acesse http://localhost:8000 (se usando servidor).

Comportamento e regras importantes
- Validações imediatas por campo e validação final ao enviar:
  - Nome obrigatório.
  - Idade numérica entre 10 e 120.
  - Resposta da capital válida após normalização (`normalize`) — aceita "Brasília" com ou sem acento.
  - Pergunta de mamífero (escolha única) — resposta correta: "baleia".
  - Cores (checkboxes) — só considera correto se exatamente `vermelho`, `azul` e `amarelo` forem selecionadas (sem `verde`).
  - Segundos devem ser número; resposta correta: `120`.
- Feedback por pergunta é mostrado nas caixas com IDs `feedback*` e erros em spans `erro*`.
- Resultado final mostra porcentagem e aplica classes visuais (`sucesso` ou `alerta`) em [`resultadoEl`](javscript.js).

Testes rápidos
- Preencha o formulário conforme regras acima e clique em "Enviar".
- Clique em "Limpar" para resetar o formulário (usa [`resetBtn`](javscript.js)).

Observações para entrega
- Publique os três arquivos juntos mantendo a estrutura atual.
- Informe no envio que a aplicação é front-end apenas e que basta abrir [index.html](index.html) no navegador.

Licença
- Use conforme solicitado pelo avaliador.
