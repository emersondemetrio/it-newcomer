# Cookies e sessões

> **Objetivo:** Explicar como um site lembra de você e como alguém poderia usar isso.
>
> **No trabalho:** A pessoa está logada na loja. Em outra aba, abre uma página estranha. Essa página manda um pedido pra loja, e a loja acha que foi a cliente.

**Antes:** Login e permissão · A assinatura digital

Um site esquece você depois de cada clique. Por isso ele te dá um **cookie**, um bilhete que o navegador mostra toda vez. Quem tem o bilhete é você.

- **Sessão:** o bilhete é um número, e os dados ficam no servidor.
- **Token (JWT):** o bilhete carrega os dados, assinados. Qualquer um lê. Ninguém consegue mudar.

**CSRF** é o caso lá de cima: o navegador mostra o bilhete por conta própria, mesmo quando o pedido veio de outro site.

Três palavras no cookie ajudam muito:

- `HttpOnly`: script não consegue ler.
- `Secure`: só viaja por HTTPS.
- `SameSite`: não vai junto em pedido que veio de outro site.

E ação que muda alguma coisa usa POST com um código secreto da página, o **token CSRF**.

## Faz isso

1. Abre o F12, aba Application, e olha os cookies de 3 sites. Quais das 3 palavras cada cookie de sessão tem?
2. Coloca um token da sua própria API num leitor de JWT que roda no seu computador. Lê o que tem dentro.
3. Na sua API, faz logout e tenta o token antigo. Ainda funcionou?
4. Conserta o que achou.

## Cola isso

```
Me ensine cookies, sessões, JWT e CSRF usando o meu projeto em FastAPI.
Pergunte antes de explicar. Eu escrevo o código.
Me ajude a escrever testes para a minha própria API: token antigo após o
logout, token mudado, token vencido, pedido sem o código CSRF.
Em cada um, pergunte qual deveria ser a resposta certa do servidor.
```

## Terminou quando

Os 4 testes passam, e o token antigo não funciona depois do logout.
