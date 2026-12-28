# Como a internet acha um site

> **Objetivo:** Descobrir em que parte do caminho uma conexão falha.
>
> **No trabalho:** "O site caiu", diz o cliente. Pra todo o resto, ele abre. O suporte pede 2 testes e descobre que o problema é a rede da empresa.

**Antes:** Linux e logs

- **IP:** o endereço de um computador.
- **DNS:** transforma `emerson.run` em um IP, como uma agenda de contatos.
- **Porta:** a entrada dentro do computador. A 443 é a dos sites seguros.
- **HTTPS:** o envelope vai fechado. Ninguém no meio do caminho lê.
- **Firewall:** decide quem entra e quem sai.

## Faz isso

1. Usa `ping`, `nslookup` e `curl -v` com 3 sites.
2. Desenha o caminho do seu celular até um deles.
3. Cola a mensagem abaixo e resolve os 5 casos.

## Cola isso

```
Me dê 5 casos de um site que não abre, um por vez: DNS, certificado,
porta fechada, sem internet, servidor com erro. Mostre o resultado de ping,
nslookup e curl. Eu digo onde quebrou e o que faria.
Dê dicas, não respostas.
```

## Terminou quando

Você resolveu os 5 e consegue explicar o que acontece quando alguém digita um endereço.
