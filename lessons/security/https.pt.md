# O cadeado do navegador

> **Objetivo:** Explicar o que acontece antes de uma página com HTTPS abrir.
>
> **No trabalho:** Às 9 da manhã a loja mostra "sua conexão não é particular". O certificado venceu de madrugada. Ninguém foi atacado, e ninguém consegue comprar.

**Antes:** Duas chaves · A assinatura digital

Antes de a página abrir, o navegador e o site fazem isso numa fração de segundo:

1. O site mostra o **certificado**: "eu sou este domínio", assinado por uma empresa em que o navegador confia.
2. O navegador confere a assinatura, o domínio e a data.
3. Os dois usam pares de chaves pra combinar uma chave só.
4. O resto vai trancado com essa chave.

Isso é o **TLS**. HTTPS é HTTP dentro do TLS.

O cadeado diz que a conversa é privada e que você está naquele domínio. **Site falso também tem cadeado.** Lê o endereço.

## Faz isso

1. Abre o certificado de 3 sites no navegador. Escreve quem assinou e quando vence.
2. Roda `curl -v` em um deles e acha as linhas do TLS.
3. Abre expired.badssl.com, um site feito pra esse teste. Lê o aviso.
4. Passa o seu site pelo SSL Labs.

## Cola isso

```
Me explique o TLS como uma conversa entre um navegador e um site, com
certificado, assinatura e chaves. Pare em cada passo e pergunte o que daria
errado sem ele. Depois me dê 5 casos de suporte com certificado: vencido,
domínio errado, relógio do computador errado, e mais 2. Eu acho a causa.
```

## Terminou quando

Você resolveu 4 dos 5 casos e consegue explicar por que site falso tem cadeado.
