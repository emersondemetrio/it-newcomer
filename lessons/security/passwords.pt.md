# Senhas e passkeys

> **Objetivo:** Guardar senha do jeito certo e impedir que alguém adivinhe.
>
> **No trabalho:** Uma loja pequena tem o banco vazado. As senhas estavam salvas com hash lento e salt, então quem roubou tem uma lista muito difícil de usar.

**Antes:** Codificar, gerar hash, criptografar · Login e permissão

**Do seu lado**

- Comprida é melhor que complicada. O NIST pede pelo menos 15 caracteres quando a senha é a única proteção.
- Troca quando tiver motivo, como um vazamento. Trocar a cada 90 dias cria senha pior.
- **Passkey:** seu celular ou computador guarda uma chave privada, e o site fica com a pública. Não tem senha pra roubar, e ela não funciona em site falso.

**Do lado do sistema**

- Salva o **hash**, nunca a senha.
- Usa um hash lento, feito pra senha, como **Argon2** ou **bcrypt**. SHA-256 é rápido demais pra isso.
- **Salt:** um pedaço aleatório junto de cada senha, pra senhas iguais terem hashes diferentes.
- **Rate limiting:** depois de alguns erros, faz esperar.

*Conferido em dezembro de 2026.*

## Faz isso

1. Liga uma passkey numa conta.
2. Na sua API de biblioteca, confere como a senha é salva. Troca pra Argon2 se não for um hash lento.
3. Faz o login esperar depois de 5 erros.
4. Escreve um teste que tenta 20 senhas erradas na sua própria API.

## Cola isso

```
Revise comigo como o meu projeto em FastAPI guarda senhas e trata o login.
Eu colo o meu código. Me pergunte sobre hash, salt, tentativas erradas e
mensagens de erro. Uma pergunta por vez, e eu conserto. Depois explique por que
"usuário não existe" e "senha errada" deveriam ser a mesma mensagem.
```

## Terminou quando

A tentativa 6 tem que esperar, e dois usuários com a mesma senha têm hashes diferentes.
