# Saiba antes do cliente

> **Objetivo:** Receber um alerta quando seu site cair.
>
> **No trabalho:** O site cai às 3h da manhã. O alerta acorda quem está de plantão, e às 3h20 ele volta. Os clientes estavam dormindo e nem viram.

**Antes:** Sua API na nuvem

Três coisas pra olhar:
- **Está no ar?** Um robô abre a página a cada poucos minutos.
- **Está lento?** Quanto tempo a maioria das pessoas espera.
- **Está falhando?** Quantos erros a cada 100 pedidos.

**UptimeRobot** e **Uptime Kuma** veem se está no ar. **Grafana** desenha os gráficos. **Sentry** junta os erros do código.

## Faz isso

1. Cria uma verificação pro seu site, com alerta no celular.
2. Derruba o site de propósito. Conta quanto o alerta demorou.
3. Coloca o Sentry e causa um erro. Lê o que ele mostra.

## Cola isso

```
Me ajude a escolher o que monitorar na minha API pequena. Sugira no máximo
4 alertas. Para cada um, pergunte: quem recebe, o que a pessoa faz, pode esperar
até amanhã. Se ninguém faz nada com ele, corte o alerta.
```

## Terminou quando

O alerta chegou em menos de 10 minutos, e você sabe o que fazer quando tocar.
