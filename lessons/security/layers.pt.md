# Proteção em camadas

> **Objetivo:** Proteger algo de um jeito que um erro só não baste pra perder.
>
> **No trabalho:** Alguém clica num e-mail falso. O computador bloqueia o arquivo, a conta tem poucas permissões e o alerta toca. Um clique, e nada foi perdido.

Toda proteção falha um dia. Por isso você coloca várias, uma atrás da outra. É a **defesa em profundidade**.

As camadas fazem 3 trabalhos diferentes:

- **Prevenir:** fechadura, MFA, **firewall**, que bloqueia conexões.
- **Detectar:** câmera, logs, alertas.
- **Recuperar:** backup, plano, servidor reserva.

**Zero trust** quer dizer que estar dentro da rede do escritório não é motivo pra confiar. Cada acesso é conferido.

Gente também é camada. Uma pessoa que consegue dizer "cliquei, me ajuda" sem medo vale muito.

## Faz isso

1. Pega o risco com a maior nota da sua tabela.
2. Escreve uma proteção de cada tipo: prevenir, detectar, recuperar.
3. Tira uma. Pergunta o que acontece se as outras falharem também.

## Cola isso

```
Vamos jogar camadas. Você é um atacante descrito só em termos gerais,
e eu protejo uma loja online pequena. Em cada rodada, você diz qual camada
falhou e aonde chegou. Eu respondo com uma proteção e digo se ela previne,
detecta ou recupera. Faça 6 rodadas, sem instruções técnicas de ataque.
No fim, diga qual tipo eu mais esqueci.
```

## Terminou quando

Você tem um desenho com pelo menos 2 proteções de cada tipo.
