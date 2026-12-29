# A criptografia está mudando

> **Objetivo:** Saber o que está acontecendo com a criptografia agora e o que uma empresa deveria fazer.
>
> **No trabalho:** Um banco guarda contratos por 20 anos. Alguém pode copiar o dado trancado hoje e abrir quando existir um ataque novo. O banco começa a trocar os algoritmos agora.

**Antes:** O cadeado do navegador

**Computador quântico.** Um grande o bastante quebraria RSA e curvas elípticas. Ele ainda não existe. Os algoritmos novos que resistem a ele se chamam **pós-quânticos**. O NIST, órgão de padrões dos Estados Unidos, publicou os primeiros em 2024, como o **ML-KEM**. Muitos navegadores já usam.

**IA.** Em dezembro de 2026, o governo dos Estados Unidos, a OpenAI e a Anthropic confirmaram que a IA achou fraquezas matemáticas em parte da criptografia em uso. Não disseram em quais algoritmos. Até 21 de dezembro, ninguém tinha publicado uma quebra na prática. O NIST pediu que as organizações acelerem a mudança pros pós-quânticos.

**O que fica:** o AES-256 e os hashes SHA-2 continuam recomendados.

**O que fazer:** listar onde você usa criptografia, manter as bibliotecas atualizadas e construir sistemas em que trocar o algoritmo seja fácil.

Esse assunto muda rápido. Pesquisa antes de repetir qualquer parte.

*Conferido em dezembro de 2026.*

## Faz isso

1. Procura notícias do NIST sobre pós-quântico. Escreve o que mudou desde esta página.
2. Lista todo lugar onde seus projetos usam criptografia: HTTPS, SSH, senhas, tokens, assinaturas.
3. Em cada um, escreve qual algoritmo usa e quem atualiza.

## Cola isso

```
Pesquise na internet a situação atual da mudança para criptografia
pós-quântica e das fraquezas que a IA achou em dezembro de 2026.
Use o NIST, as páginas dos fabricantes e notícias sérias. Separe três listas:
confirmado, não se sabe, boato. Dê o link e a data de cada item.
Depois me faça 5 perguntas sobre o que uma empresa pequena deveria fazer primeiro.
```

## Terminou quando

Você tem a lista dos seus projetos e um parágrafo com o que está confirmado hoje, com fontes.
