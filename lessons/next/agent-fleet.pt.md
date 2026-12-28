# Vários agentes ao mesmo tempo

> **Objetivo:** Manter 3 agentes de código trabalhando em paralelo sem se perder.
>
> **No trabalho:** Alguém de dev começa a manhã com 3 tarefas: um agente conserta um defeito, outro escreve testes, outro atualiza a documentação. A pessoa vai de um pro outro, respondendo e revisando.

**Antes:** Claude Code, Codex, Copilot: IA que programa · Git e GitHub

Com um agente, você espera. Com vários, você gerencia. O problema novo é saber qual terminou, qual travou e qual precisa de você.

- **herdr** é um programa de código aberto pra isso. Ele mantém os terminais rodando em segundo plano depois que você fecha a janela, e marca cada agente como trabalhando, travado ou pronto. Funciona com Claude Code, Codex e outros.
- **tmux** é a ferramenta mais antiga que inspirou essa ideia. Divide um terminal em vários.
- **git worktree** dá pra cada agente a sua própria pasta do mesmo projeto. Um não escreve por cima do outro.

Começa com 2. Cada agente cria trabalho pra você revisar.

*Conferido em dezembro de 2026.*

## Faz isso

1. Lê a página de instalação em herdr.dev e instala no seu computador.
2. Abre 2 terminais nele, fecha a janela e abre de novo. Eles continuam lá.
3. Cria 2 worktrees do seu projeto.
4. Dá uma tarefa pequena pra um agente em cada um. Revisa os dois antes de juntar.

## Cola isso

```
Me ensine git worktree com um exemplo pequeno: o que é, como criar dois,
como juntar o trabalho e como apagar. Um comando por vez.
Depois me dê 2 tarefas pequenas do meu projeto que não mexem nos mesmos
arquivos, para dois agentes trabalharem ao mesmo tempo.
```

## Terminou quando

Dois agentes terminaram duas tarefas, e você revisou e juntou as duas.
