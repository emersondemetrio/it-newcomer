# Chaves que vazam

> **Objetivo:** Manter senha e chave fora do código, e reagir quando uma escapa.
>
> **No trabalho:** Um dev publica uma chave da nuvem sem querer na sexta à noite. Robôs leem o GitHub o tempo todo. Na segunda, a conta está altíssima.

**Antes:** Git e GitHub · Quem é você e o que você pode fazer?

**Segredo** é qualquer chave que abre alguma coisa: senha, token, chave de API.

Onde vaza: no código, no histórico do Git, num print, num log, num chat de IA.

**A ordem, quando uma escapa**

1. **Cancela** a chave. Isso vem primeiro.
2. Cria uma nova.
3. Procura nos registros quem usou.
4. Limpa o histórico.

Apagar o arquivo não resolve. O Git lembra, e já pode existir uma cópia.

Em empresa, segredo mora num **cofre**, um programa que entrega pra cada sistema só a chave dele e troca de tempos em tempos.

## Faz isso

1. Roda o **gitleaks** nos seus projetos. Ele procura no histórico também.
2. Passa toda chave pra variável de ambiente. Coloca o `.env` no `.gitignore`.
3. Faz um simulado: põe uma chave falsa num projeto de teste, acha com o gitleaks e segue os 4 passos.
4. Vê se a proteção de segredos do GitHub está ligada nos seus repositórios.

## Cola isso

```
Faça um simulado comigo: uma chave do meu projeto de teste vazou no GitHub.
Você conta a história aos pedaços e eu decido o que fazer, em ordem.
Inclua uma armadilha: alguém me pede para apagar o arquivo e esquecer.
No fim, me ajude a escrever um guia de meia página para o meu time.
Nunca me peça para colar uma chave de verdade.
```

## Terminou quando

O gitleaks não acha nada nos seus projetos, e o guia de meia página está pronto.
