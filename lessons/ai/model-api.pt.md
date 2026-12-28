# Chame um modelo pelo seu código

> **Objetivo:** Mandar texto pra uma IA de dentro de um programa em Python e usar a resposta.
>
> **No trabalho:** Uma loja recebe 300 avaliações por semana. Um script manda cada uma pra um modelo e salva um resumo de uma linha ao lado.

**Antes:** Computador e o básico de Python

## Faz isso

1. Cria uma chave gratuita da API do Gemini no Google AI Studio. Deixa o pagamento desligado.
2. Salva a chave na variável de ambiente `GEMINI_API_KEY`. Fora do código e fora do GitHub.
3. Cola a mensagem abaixo e escreve um script que resume 10 textos.

No plano gratuito, o Google pode usar o que você envia. Usa textos inventados.

## Cola isso

```
Me ensine a chamar a API do Gemini em Python com a biblioteca
google-genai. Sou iniciante. Confira antes o guia oficial atual,
porque os nomes dos modelos mudam.
Comece com um pedido só. Depois me ajude a ler 10 textos de um arquivo e
salvar um resumo de uma linha de cada. Eu escrevo o código e você revisa.
Mostre o que acontece quando a chave está errada e quando o limite acaba.
```

## Terminou quando

O script lê 10 textos e salva 10 resumos.
