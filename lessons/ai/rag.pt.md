# RAG: respostas dos seus documentos

> **Objetivo:** Criar um chat que responde usando um PDF e mostra onde achou a resposta. RAG vem de retrieval-augmented generation: primeiro busca, depois responde.
>
> **No trabalho:** O RH recebe a mesma pergunta sobre férias 30 vezes por mês. As regras entram em um chat interno, e ele responde com o número da página.

**Antes:** Respostas em formato fixo

## Faz isso

1. Escolhe um PDF público de 10 a 30 páginas, como o manual de um produto.
2. Cola a mensagem abaixo e constrói em 4 partes: ler, dividir, buscar, responder.
3. Faz 5 perguntas que estão no PDF e 2 que não estão.

## Cola isso

```
Me ajude a construir um RAG pequeno em Python, passo a passo:
1. ler um PDF, 2. dividir o texto em pedaços e guardar o número da página,
3. achar os 3 pedaços mais próximos da minha pergunta,
4. mandar só esses pedaços para a API do Gemini e pedir a resposta com a página.
Se a resposta não estiver nos pedaços, ele deve dizer "não encontrei".
Explique embeddings com um exemplo do dia a dia. Eu escrevo o código.
```

## Terminou quando

Ele responde às 5 com a página certa e diz "não encontrei" nas outras 2.
