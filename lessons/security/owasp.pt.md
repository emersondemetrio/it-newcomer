# Os 10 riscos mais comuns da web

> **Objetivo:** Conhecer o OWASP Top 10 e ver um risco acontecer.
>
> **No trabalho:** Um cliente pergunta: "o sistema de vocês segue o OWASP Top 10?" O time abre a lista e responde ponto por ponto.

**Antes:** O que pode e o que é crime · Segurança básica

A **OWASP** é um grupo sem fins lucrativos. O Top 10 dela é a lista que toda vaga de web cita. A edição de 2025:

1. Controle de acesso quebrado: ver o que é de outra pessoa
2. Configuração errada: senha padrão, painel aberto
3. Falha na cadeia de fornecedores: problema no código dos outros
4. Falha de criptografia
5. Injeção: um campo que vira comando
6. Projeto inseguro: a ideia já nasceu errada
7. Falha de autenticação
8. Programa ou dado mudado sem conferência
9. Falta de logs e alertas
10. Erro mal tratado

Os números 1, 4, 5 e 7 você já viu neste caminho.

A **OWASP Juice Shop** é uma loja falsa cheia de furos, feita pra treinar. Roda só no seu computador.

*Conferido em dezembro de 2026.*

## Faz isso

1. Roda a loja com Docker: `docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop`
2. Abre `http://localhost:3000` e acha o placar dela. É o primeiro desafio.
3. Resolve 3 desafios de uma estrela. Escreve qual dos 10 riscos é cada um.

## Cola isso

```
Estou rodando a OWASP Juice Shop no meu próprio computador para estudar.
Sou iniciante. Em cada desafio que eu escolher, pergunte o que já tentei e dê
uma dica por vez, nunca a resposta inteira. Depois que eu resolver, pergunte
qual item do OWASP Top 10 é e como o dev deveria ter evitado.
```

## Terminou quando

Você resolveu 3 desafios e escreveu o conserto de cada um.
