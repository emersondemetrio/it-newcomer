# Construa uma API que outros usam

> **Objetivo:** Criar uma API com FastAPI que confere os dados e explica os erros.
>
> **No trabalho:** O app, o site e uma empresa parceira usam a mesma API. Se a data vem errada, ela diz "use AAAA-MM-DD", e ninguém precisa ligar pro suporte.

**Antes:** APIs: como os sistemas conversam · Escreva código melhor

**FastAPI** é uma ferramenta de Python pra APIs, comum nas vagas. Ela confere o que chega e cria sozinha uma página de documentação, em `/docs`.

## Faz isso

1. Cria uma API pra uma biblioteca: listar, buscar, emprestar, devolver.
2. Recusa dado errado com uma mensagem clara.
3. Escreve 6 testes, 3 deles pra erros.

## Cola isso

```
Me guie para construir uma API pequena com FastAPI e SQLite para uma biblioteca.
Eu escrevo o código. Pergunte o que cada rota deve responder quando o livro
não existe, já está emprestado ou a data está errada.
No fim, seja outra pessoa de dev: use só a minha página /docs e diga
o que ficou confuso.
```

## Terminou quando

Alguém usou a sua API lendo só a página `/docs`.
