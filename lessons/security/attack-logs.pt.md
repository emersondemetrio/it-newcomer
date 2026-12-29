# Ache o ataque nos logs

> **Objetivo:** Ler milhares de linhas e achar as que importam.
>
> **No trabalho:** Às 3 da manhã, uma conta entra de outro país depois de 200 senhas erradas. Quem está no turno vê o alerta, bloqueia a conta e abre o caso.

**Antes:** Linux e logs · O mapa dos ataques

Esse é o dia a dia de um **SOC**, o time que vigia os sistemas.

O que parece estranho:

- Muitos erros e depois um acerto.
- Login num horário ou lugar que não é normal praquela pessoa.
- Um endereço pedindo páginas em ordem: `/user/1`, `/user/2`, `/user/3`.
- Muito dado saindo.

Pra ver o estranho, precisa conhecer o normal. A maioria dos alertas não é nada. A habilidade é decidir rápido e escrever o motivo.

O **SIEM** é o programa que junta os logs de todos os sistemas. O Wazuh é grátis. O Splunk é comum em empresa.

## Faz isso

1. Cola a mensagem abaixo e cria o arquivo de log.
2. Acha o ataque com `grep`, `sort` e `uniq -c`, ou com pandas.
3. Escreve o relatório: quando começou, qual conta, até onde chegaram, o que você faria agora.
4. Escreve uma regra de alerta que teria avisado, com pouco alarme falso.

## Cola isso

```
Crie um script em Python que gera um log de servidor web com 3.000 linhas
inventadas de um dia normal e um ataque escondido no meio. Use só IPs
reservados para exemplo. Não me conte qual é o ataque. Depois que eu rodar,
pergunte o que achei e com qual comando. Dê dicas só se eu pedir.
Depois faça o papel do meu chefe: 4 perguntas difíceis sobre o meu relatório.
```

## Terminou quando

Seu relatório tem a hora, a conta e a prova, e a sua regra pegou o ataque.
