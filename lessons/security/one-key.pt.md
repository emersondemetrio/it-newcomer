# Uma chave

> **Objetivo:** Trancar e abrir um arquivo com a mesma chave.
>
> **No trabalho:** Roubam um notebook de dentro do carro. O disco estava criptografado, então a empresa perdeu um notebook e nenhum dado.

**Antes:** Codificar, gerar hash, criptografar

Na criptografia **simétrica**, a mesma chave tranca e abre. É rápida. O disco do seu celular usa. O algoritmo mais comum é o **AES**.

O algoritmo é público. O que você esconde é a chave.

A parte difícil é a própria chave:

- Onde você guarda?
- Como entrega pra outra pessoa?
- E se perder? O dado já era.

Usa uma biblioteca conhecida e a receita pronta dela. Não inventa seu próprio algoritmo, mesmo que pareça esperto.

## Faz isso

1. Instala o pacote `cryptography` do Python e usa o **Fernet**, a receita pronta dele com AES.
2. Criptografa um arquivo de texto, apaga a cópia original e abre de novo com a chave.
3. Tenta abrir com outra chave. Depois muda uma letra do arquivo trancado e tenta.
4. Confere se o disco do seu computador está criptografado: BitLocker no Windows, FileVault no Mac.

## Cola isso

```
Me ensine criptografia simétrica com Python e Fernet, do pacote cryptography.
Eu escrevo o código. Use só arquivos inventados.
Pergunte em cada passo: onde está a chave agora, e quem consegue ler?
No fim, me mostre 3 jeitos ruins de guardar uma chave e pergunte o que
está errado em cada um.
```

## Terminou quando

O arquivo abriu com a chave certa e recusou a chave errada e o arquivo mudado.
