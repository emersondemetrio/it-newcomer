# Cache e filas

> **Objetivo:** Responder rápido e deixar o trabalho pesado pra depois.
>
> **No trabalho:** Na Black Friday, 5.000 pessoas compram ao mesmo tempo. O site diz "pedido recebido" na hora, e os e-mails saem aos poucos.

**Antes:** Construa uma API que outros usam

- **Cache:** guardar uma resposta pronta por um tempo. A tabela de preços não muda a cada segundo.
- **Fila:** uma lista de tarefas esperando. Um programa coloca, outro tira e faz.
- **Redis** faz os dois, e aparece em muita vaga.

A parte difícil: o que acontece se a tarefa rodar duas vezes?

## Faz isso

1. Escolhe uma rota lenta da sua API e coloca um cache de 60 segundos.
2. Cria uma tarefa que demora 10 segundos e coloca em uma fila.
3. Para o programa que faz as tarefas no meio de uma. Vê o que se perdeu.

## Cola isso

```
Me ensine cache e filas com Redis e Python, com o exemplo de uma pizzaria.
Me ajude a colocar os dois na minha API, um passo por vez.
Depois crie problemas: preço velho no cache, tarefa feita duas vezes, programa
que morreu. Eu explico como resolver cada um antes de você mostrar.
```

## Terminou quando

A rota responde na hora, e nenhuma tarefa se perde quando o programa para.
