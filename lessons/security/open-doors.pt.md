# Portas abertas

> **Objetivo:** Descobrir o que o seu computador mostra pra rede.
>
> **No trabalho:** A empresa descobre um banco de teste aberto pra internet há dois anos. Ninguém lembrava. Uma varredura nos próprios endereços achou em 5 minutos.

**Antes:** Como a internet acha um site · O que pode e o que é crime

Um computador tem 65.535 portas numeradas. Cada programa que espera conexão abre uma: 443 pro HTTPS, 22 pro SSH, 5432 pro PostgreSQL.

- `127.0.0.1` quer dizer que só este computador entra.
- `0.0.0.0` quer dizer que a rede toda entra.

O **firewall** decide quais portas respondem. A **VPN** cria um corredor privado pras que não deveriam ser públicas.

O **nmap** lista as portas abertas de uma máquina. Usa no seu próprio computador, ou em `scanme.nmap.org`, que os criadores deixaram aberto pra treino.

## Faz isso

1. Roda `nmap localhost`. Em cada porta, descobre o programa.
2. Fecha uma que você não precisa.
3. Sobe um servidor em `0.0.0.0` e abre pelo celular. Muda pra `127.0.0.1` e tenta de novo.
4. Abre a página do seu roteador: senha nova, sistema atualizado e "UPnP" desligado, se você não usa.

## Cola isso

```
Rodei o nmap no meu próprio computador. Me ajude a entender o resultado.
Em cada porta aberta, pergunte o que eu acho que é antes de explicar.
Depois me ajude a decidir: precisa estar aberta, para quem, e como fecho
no meu sistema? Não sugira varrer máquinas que não são minhas.
```

## Terminou quando

Você sabe dizer pra que serve cada porta aberta e fechou pelo menos uma.
