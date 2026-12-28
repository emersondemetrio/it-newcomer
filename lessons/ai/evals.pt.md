# Meça a qualidade

> **Objetivo:** Saber com um número se a sua IA melhorou ou piorou. Esse teste se chama eval.
>
> **No trabalho:** Alguém muda o prompt pra arrumar uma resposta e estraga outras dez. O time roda as perguntas de teste antes de cada mudança e percebe.

**Antes:** RAG: respostas dos seus documentos

## Faz isso

1. Escreve 20 perguntas sobre o seu PDF, com a resposta certa e a página.
2. Cola a mensagem abaixo e escreve um script que roda as 20.
3. Muda uma coisa: o prompt ou o tamanho dos pedaços. Roda de novo e compara.

## Cola isso

```
Me ajude a escrever um eval para o meu chat de PDF. Tenho um arquivo CSV
com pergunta, resposta certa e página.
O script faz cada pergunta, salva a resposta e dá pontos
pela página certa e pelo conteúdo certo. Eu confiro 5 à mão,
para ver se a nota é justa. Eu escrevo o código e você revisa.
```

## Terminou quando

Você tem duas notas, antes e depois, e sabe qual versão é melhor.
