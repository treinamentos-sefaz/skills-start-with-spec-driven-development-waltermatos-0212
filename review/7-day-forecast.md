# Review: previsão de 7 dias

## Achados

- Nenhum achado bloqueante.
- Risco residual: o serviço solicita `forecast_days=7`, mas não valida nem limita
  o conteúdo diário recebido. A apresentação confia em `daily.time` e nos arrays
  paralelos, conforme o contrato do tipo `DailyForecast`.

## Matriz de rastreabilidade

| Âncora | Planejamento | Implementação e evidência | Status |
|---|---|---|---|
| Intenção: selecionar cidade e ver 7 dias | `intentions/7-day-forecast.md` | `specs/weather-app-spec.md` | Verde |
| CA5.1: exatamente 7 dias | `plans/weather-app-plan.md`, T9-T11 | `src/services/weather.test.ts`, `src/components/WeatherCard.test.tsx`, `e2e/search.spec.ts` | Verde |
| CA5.2: máxima e mínima por dia | `plans/weather-app-plan.md`, T9-T11 | `src/services/weather.ts`, `src/components/WeatherCard.tsx` e testes F5 | Verde |
| CA5.3: condição WMO por dia | `plans/weather-app-plan.md`, T9-T11 | `src/components/WeatherCard.tsx` e testes F5 | Verde |
| F1-F4 preservadas | Baseline da spec e T1-T8 | Testes baseline unitários, de componente e E2E | Verde |
| Loop de validação | Regra de replanejamento | `feedback/7-day-forecast-loop.md` | Verde |

## Resumo

A mudança está pronta para PR. `pnpm lint`, `pnpm build`, `pnpm test` e
`pnpm test:e2e` passaram; o Vitest confirmou 24 testes e o Playwright confirmou
5 testes. As validações SDD de feedback e full passaram, com rastreabilidade
completa de intenção até evidência. O único risco residual é uma resposta diária
malformada da API externa com menos ou mais entradas que o período solicitado;
a integração já pede exatamente sete dias e os fixtures determinísticos cobrem
o contrato observado de sete entradas.
