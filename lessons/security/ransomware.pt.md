# O dia em que trancam os arquivos

> **Objetivo:** Preparar um backup que sobrevive a um ataque.
>
> **No trabalho:** Na segunda, todo arquivo do escritório tem um nome estranho e um bilhete pede dinheiro. A empresa tinha uma cópia fora da rede. Na quarta está funcionando de novo.

**Antes:** Proteção em camadas

**Ransomware** tranca os arquivos. Muitos grupos também copiam os dados e ameaçam publicar. Pagar não garante nada.

A **regra 3-2-1**:

- **3** cópias do que importa
- em **2** tipos de lugar diferentes
- com **1** delas fora, desconectada ou impossível de mudar

Backup que fica sempre conectado é trancado junto. Sincronização, como Google Drive ou iCloud, copia o arquivo trancado por cima do bom, embora muitas guardem versões antigas por alguns dias.

Backup que ninguém restaurou é só esperança.

Dois números que empresa usa: **RPO**, quanto trabalho você aceita perder, e **RTO**, quanto tempo aceita ficar parada.

## Faz isso

1. Faz o 3-2-1 das suas fotos e documentos.
2. Criptografa a cópia que fica fora de casa.
3. Restaura uma pasta em outro computador. Cronometra.
4. Escreve o seu RPO e o seu RTO.

## Cola isso

```
Fiz um plano de backup com a regra 3-2-1 para os meus arquivos. Teste com 6
desastres, um por vez: ransomware, notebook roubado, incêndio, erro meu, conta
da nuvem bloqueada, disco quebrado. Eu digo o que perco e quanto demora para
voltar. Aponte onde o plano falha.
Meu plano:
```

## Terminou quando

Você restaurou uma pasta do backup, e o plano sobrevive aos 6 desastres.
