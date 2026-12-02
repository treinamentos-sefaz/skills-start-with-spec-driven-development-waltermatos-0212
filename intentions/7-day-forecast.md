# Intenção: Previsão para 7 dias
   

//walter

## Intenção

Permitir que o usuário, após selecionar uma cidade, consulte a previsão do tempo para os próximos 7 dias, além do clima atual já existente.

## Valor esperado

O usuário consegue planejar a semana (por exemplo, viagens ou atividades ao ar livre) sem sair da aplicação e sem consultar outras fontes.

## Resultados desejados

- Após selecionar uma cidade, a aplicação exibe uma previsão para 7 dias.
- Cada dia mostra a data, a condição climática (descrição e representação visual), a temperatura máxima e a temperatura mínima.
- A previsão é consultada a partir da cidade selecionada, reaproveitando o fluxo de busca de cidade (F1) e de clima atual (F2).

## Restrições

- Aplicação web estática, sem backend próprio: a previsão deve vir de API externa, interceptada com fixtures determinísticas nos testes E2E.
- Stack e princípios definidos em `constitution.md` (React 18, TypeScript strict, Vite, Vitest, Testing Library e Playwright).
- Novo comportamento observável exige atualização de `specs/weather-app-spec.md` com novos IDs e critérios de aceite; os IDs existentes devem ser preservados.
- Histórico persistido e cidades favoritas continuam fora do escopo.

## Dúvidas

- Qual API de previsão será usada e quais unidades (°C ou °F) serão exibidas?
- Em caso de falha da API de previsão, o clima atual deve continuar visível?
- A previsão de 7 dias substitui o clima atual ou aparece como seção adicional?
