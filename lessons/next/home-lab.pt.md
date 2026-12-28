# Um laboratório em casa

> **Objetivo:** Transformar um computador velho ou um Raspberry Pi no seu próprio servidor.
>
> **No trabalho:** Na entrevista perguntam sobre Linux e redes. Você conta do servidor em casa: o que instalou, o que quebrou, como arrumou.

**Antes:** Linux e logs

Um **home lab** é um computador em casa pra aprender. Um notebook velho serve. O **Raspberry Pi** é um computador do tamanho de um cartão, que gasta pouca energia.

O que o pessoal roda nele:
- **Home Assistant:** controla luzes, sensores e tomadas de várias marcas.
- **Immich:** suas fotos, com busca, sem mensalidade.
- **Pi-hole:** bloqueia anúncios na rede inteira da casa.
- uma IA pequena, com Ollama
- os próprios projetos

Deixa dentro da rede de casa. Abrir pra internet exige uma segurança que você vai aprender depois. E guarda uma cópia das fotos em outro lugar.

*Conferido em dezembro de 2026.*

## Faz isso

1. Pega um computador velho e instala Linux. Copia os arquivos antes: a instalação apaga o disco.
2. Acessa pelo seu computador com `ssh`.
3. Instala um serviço da lista, com Docker.
4. Reinicia o computador. Voltou tudo?

## Cola isso

```
Me ajude a montar um home lab com o que eu tenho: (descreva seu computador).
Comece pelo backup e pela instalação do Linux. Um passo por vez.
Depois me ajude a instalar um serviço com Docker e a fazer ele iniciar sozinho.
Explique IP, porta e SSH quando aparecerem. Avise antes de qualquer passo
que apaga dados ou abre minha rede para a internet.
```

## Terminou quando

O serviço voltou sozinho depois de reiniciar, e você usa pelo celular.
