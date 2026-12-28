# Login e permissão

> **Objetivo:** Deixar as pessoas entrarem e verem só o que é delas.
>
> **No trabalho:** Alguém troca o número do endereço de 101 pra 102 e vê a fatura de outro cliente. Esse erro é comum, e o login estava funcionando.

**Antes:** Construa uma API que outros usam · Segurança básica

- **Autenticação:** quem é você?
- **Autorização:** você pode fazer isso?
- **Hash:** a senha vira um código que não volta atrás. O sistema nunca guarda a senha de verdade.
- **OAuth:** "entrar com o Google".

Em produto de verdade, usa uma biblioteca ou um serviço pronto. Constrói o seu só pra aprender.

## Faz isso

1. Coloca login na sua API da biblioteca, com as senhas salvas como hash.
2. Cria dois usuários. Cada um vê só os próprios empréstimos.
3. Tenta ver o empréstimo do outro trocando o número.

## Cola isso

```
Me ensine login em FastAPI para aprender. Explique hash, sessão e token
com exemplos do dia a dia. Um passo por vez, eu escrevo o código.
Depois ataque comigo: número trocado, token vencido, senha errada várias
vezes. Em cada um, pergunte onde deveria estar a conferência.
```

## Terminou quando

Trocar o número no endereço devolve "sem permissão".
