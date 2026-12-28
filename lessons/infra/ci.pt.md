# Testes e publicação no automático

> **Objetivo:** Publicar com um push no GitHub, com testes antes.
>
> **No trabalho:** Um time publica 10 vezes por dia sem medo. Cada mudança passa pelos testes, e se um falhar, ela não sai.

**Antes:** Git e GitHub · Escreva código melhor

**CI/CD** quer dizer: a cada push, um robô roda os testes, e se tudo passar, ele publica. O **GitHub Actions** faz isso, com uma cota gratuita pra projetos públicos.

## Faz isso

1. Cria uma action que roda seus testes a cada push.
2. Quebra um teste e vê o X vermelho no pull request.
3. Faz ela publicar sua página quando os testes passarem.

## Cola isso

```
Me ajude a criar um arquivo do GitHub Actions para o meu projeto. Explique cada
linha antes de ir para a próxima: quando roda, onde roda, quais passos.
Depois pergunte onde uma senha deve ficar guardada e por que nunca neste arquivo.
```

## Terminou quando

Uma mudança com erro foi barrada, e uma boa foi publicada sozinha.
