# Uma sala fechada pro agente

> **Objetivo:** Deixar um agente rodar comandos onde não consegue quebrar nada importante.
>
> **No trabalho:** Um agente rodou um comando de limpeza no lugar errado. Em um sandbox, o time joga a cópia fora e recomeça em um minuto.

**Antes:** Linux e logs · Claude Code, Codex, Copilot: IA que programa

Um **sandbox** é uma cópia isolada: arquivos próprios, rede própria, nenhuma senha de verdade. Os agentes de código estão indo pra lá, longe dos sistemas que os clientes usam.

Três camadas de proteção:
- **Isolamento:** roda dentro de um contêiner, com **Docker** por exemplo.
- **Permissão:** lê tudo que precisa, e pergunta antes de apagar, enviar ou pagar.
- **Segredos:** só chaves de teste, com limite baixo de gasto.

Uma pergunta útil: se ele fizer a pior coisa possível, o que eu perco?

*Conferido em dezembro de 2026.*

## Faz isso

1. Instala o Docker e roda seu projeto dentro de um contêiner.
2. Apaga um arquivo no contêiner. Confere que o original está a salvo.
3. Faz uma lista: o que o agente faz sem perguntar, o que precisa do seu sim, o que é proibido.

## Cola isso

```
Me ensine Docker com um objetivo: rodar um agente de código com segurança no meu projeto.
Explique imagem, contêiner e volume com um exemplo do dia a dia.
Me ajude a escrever um Dockerfile simples, um passo por vez.
Depois me teste: descreva 5 comandos que um agente quer rodar, e eu digo
permitir, perguntar ou proibir, e por quê.
```

## Terminou quando

Você apagou o contêiner, criou outro e não perdeu nada.
