---
name: code-readability
description: Aplique code-readability quando relevante para tarefas de engenharia.
---
# code-readability

Prefira variáveis intermediárias nomeadas a chamadas aninhadas e casts. Extraia dados da requisição explicitamente, invoque o serviço e retorne a resposta. Use nomes descritivos e retornos antecipados. Exemplo: `const user = response.locals.user; const result = await service.listUsers(user); response.json(result);` em vez de aninhar tudo em response.json. Evite handlers de uma linha desnecessários.

## Verificação
Confira o diff contra estas regras; relate exceções e evidências.
