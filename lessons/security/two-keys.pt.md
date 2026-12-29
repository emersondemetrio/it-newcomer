# Duas chaves

> **Objetivo:** Mandar um segredo pra alguém que você nunca encontrou.
>
> **No trabalho:** Uma pessoa nova no time precisa entrar no servidor. Ela manda uma chave pública pelo chat, sem nenhum segredo. Ninguém digitou senha.

**Antes:** Uma chave

Com uma chave só, você precisa de um jeito seguro de entregar ela. A criptografia **assimétrica** resolve com um par:

- **Chave pública:** você dá pra todo mundo. É um cadeado aberto.
- **Chave privada:** fica com você. Ela abre o cadeado.

Quem tem a sua chave pública consegue trancar uma mensagem. Só você abre.

É lenta. Por isso os sistemas usam as duas chaves pra combinar uma chave só, e usam essa no resto. O WhatsApp e o site do seu banco fazem assim.

Os nomes que você vai ver: **RSA** e **curvas elípticas** (Ed25519, X25519).

## Faz isso

1. Cria um par com `ssh-keygen -t ed25519`. Olha os dois arquivos. Qual deles pode ser publicado?
2. Coloca a pública no seu GitHub e clona um projeto por SSH.
3. No Python, tranca uma mensagem com a chave pública e abre com a privada.

## Cola isso

```
Me ensine chave pública e chave privada. Comece com cadeados e caixas, sem
matemática. Me pergunte quem consegue abrir o quê em 5 situações.
Depois me guie para criar uma chave SSH e trancar uma mensagem pequena em
Python com o pacote cryptography. Eu escrevo o código.
No fim, explique por que os sistemas misturam os dois tipos.
```

## Terminou quando

Você clonou um projeto com a sua chave SSH, e a chave privada nunca foi enviada pra ninguém.
