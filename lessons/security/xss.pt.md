# O comentário que roda código

> **Objetivo:** Impedir que o texto de um usuário vire código na página.
>
> **No trabalho:** Alguém escreve um comentário na página de uma loja. Todo mundo que abre a página manda a própria sessão pra um estranho, sem clicar em nada.

**Antes:** JavaScript: faça a página reagir · Os 10 riscos mais comuns da web

O nome é **XSS**. A página pega o que a pessoa escreveu e mostra como HTML. Se o texto tem um script, o navegador roda, porque veio do site.

É o mesmo erro do SQL injection: **dado virou comando**.

O que protege:

- Mostrar texto como texto. No JavaScript, usa `textContent`, não `innerHTML`.
- O React já faz isso, até alguém usar `dangerouslySetInnerHTML`.
- **CSP:** uma regra que diz ao navegador quais scripts podem rodar.
- Cookie de sessão com `HttpOnly`, que script não consegue ler.

## Faz isso

1. Constrói uma página com caixa de comentário que usa `innerHTML`. Roda só no seu computador.
2. Escreve um comentário em negrito, com tags HTML. Vê a página obedecer.
3. Troca pra `textContent` e tenta de novo.
4. Faz o primeiro laboratório de XSS na PortSwigger Web Security Academy. É grátis.

## Cola isso

```
Me ensine XSS numa página pequena que roda só no meu computador. Eu escrevo o
código. Comece com um comentário que mostra texto em negrito e pergunte por que
isso é um problema. Use só testes inofensivos, como um alert. Depois me guie em
3 proteções: textContent, CSP e cookie HttpOnly. Em cada uma, pergunte o que
ela não cobre.
```

## Terminou quando

O mesmo comentário aparece como texto comum, e você resolveu o laboratório.
