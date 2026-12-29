# A assinatura digital

> **Objetivo:** Provar quem escreveu algo e que ninguém mudou.
>
> **No trabalho:** O celular recusa uma atualização porque a assinatura não bate. Alguém tinha mudado o arquivo no caminho.

**Antes:** Duas chaves

O mesmo par de chaves, no outro sentido:

- Você **assina** com a chave privada.
- Todo mundo **confere** com a sua chave pública.

Se uma letra mudar, a conferência falha. Assinatura não esconde o texto. Ela prova o autor e o conteúdo.

Você usa todo dia: atualização de app, mensagens de **Pix** entre bancos, contrato assinado no **gov.br**, commit com o selo "Verified" no GitHub.

## Faz isso

1. Assina um arquivo de texto com Python ou com `ssh-keygen -Y sign`.
2. Confere a assinatura. Muda uma vírgula e confere de novo.
3. Liga a assinatura de commits com a sua chave SSH no GitHub. Faz um commit com o selo "Verified".

## Cola isso

```
Me ensine assinatura digital. Eu escrevo o código em Python com Ed25519, do
pacote cryptography. Depois me pergunte sobre 6 situações, uma por vez:
assinatura resolve, criptografia resolve, ou preciso das duas?
Inclua um caso em que alguém roubou a chave privada.
```

## Terminou quando

O GitHub mostra "Verified" no seu commit, e o arquivo mudado falhou na conferência.
