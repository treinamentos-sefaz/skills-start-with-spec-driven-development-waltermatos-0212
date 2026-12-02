# Review: previsão de 7 dias

## Achados

- Nenhum achado bloqueante.
- Lacuna registrada no feedback: o serviço solicita `forecast_days=7`, mas não
  valida nem limita o conteúdo diário recebido. A lacuna foi encaminhada ao
  loop de planejamento e incorporada como T12.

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

A lacuna registrada no review foi tratada pela T12. `pnpm lint`, `pnpm build`,
`pnpm test` e `pnpm test:e2e` serão revalidados, assim como o feedback e a
rastreabilidade completa. A fronteira do serviço agora rejeita respostas com
menos de sete dias e limita respostas extras aos primeiros sete; assim, a
apresentação não pode exceder o contrato observável de sete entradas.
