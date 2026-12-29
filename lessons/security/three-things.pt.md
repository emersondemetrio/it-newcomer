# Codificar, gerar hash, criptografar

> **Objetivo:** Separar três coisas que parecem iguais.
>
> **No trabalho:** Um dev escreve "as senhas estão criptografadas em base64". Base64 não é cadeado. Qualquer um desfaz em um segundo.

- **Codificar:** mudar o formato. Qualquer um desfaz. Exemplo: base64.
- **Hash:** transformar qualquer texto num código de tamanho fixo. Não tem volta. O mesmo texto dá sempre o mesmo código. Exemplo: SHA-256.
- **Criptografar:** trancar com uma chave. Quem tem a chave abre. Exemplo: AES.

Pra que serve cada um:

- Codificar pra **enviar** num formato que o sistema aceita.
- Hash pra **conferir** se algo mudou.
- Criptografar pra **esconder**.

## Faz isso

1. No Python, usa `base64` pra codificar seu nome e voltar.
2. Usa `hashlib.sha256` numa frase. Muda uma letra e compara os dois códigos.
3. Gera o hash de um arquivo. Muda um byte e gera de novo.

## Cola isso

```
Me ensine codificação, hash e criptografia em Python, com base64 e hashlib.
Eu escrevo o código. Em cada passo, peça para eu prever o resultado antes.
Depois me dê 8 casos de sistemas reais, um por vez, e eu digo qual
das três usar: conferir um download, enviar uma imagem em JSON,
proteger um backup, e outros.
```

## Terminou quando

Você acertou 7 dos 8 casos e consegue explicar por que uma letra muda o hash inteiro.
