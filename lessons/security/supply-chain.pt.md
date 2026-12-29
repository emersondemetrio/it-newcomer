# Código dos outros

> **Objetivo:** Saber o que tem dentro do seu projeto e qual parte é perigosa.
>
> **No trabalho:** Um pacote pequeno, usado por milhares de empresas, ganha uma versão ruim numa terça. Os times que sabiam o que usavam levaram 10 minutos pra conferir. Os outros levaram uma semana.

**Antes:** Git e GitHub · Testes e publicação no automático

Você instala um pacote, e ele traz 40. Cada um foi escrito por alguém que você não conhece.

O que dá errado:

- Um furo conhecido numa versão velha. Furo conhecido tem número, o **CVE**.
- Roubam a conta do autor, e sai uma versão ruim.
- Um pacote falso com nome quase igual.
- A IA sugere um pacote que não existe, e alguém cria.

O que protege: um **lock file** com as versões exatas, aviso automático, poucos pacotes, e esperar uns dias antes de instalar uma versão que acabou de sair.

## Faz isso

1. Roda `pip-audit` num projeto Python e `npm audit` num de JavaScript.
2. Liga o **Dependabot** no GitHub. Lê um alerta até o fim.
3. Lista todos os pacotes de um projeto, com os que vieram junto. Quantos são?
4. Tira um que você não precisa.

## Cola isso

```
Rodei pip-audit e npm audit nos meus projetos. Me ajude a ler o resultado.
Em cada problema, me pergunte: meu código usa essa parte, ela recebe dados
de estranhos, existe versão consertada? Depois eu decido a ordem.
Me dê uma lista de 6 perguntas para responder antes de instalar um pacote novo.
```

## Terminou quando

A auditoria não mostra nada sério, e você tem a lista de 6 perguntas.
