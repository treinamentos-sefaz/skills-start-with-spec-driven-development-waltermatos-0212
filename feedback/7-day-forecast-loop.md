# Loop de feedback: previsão de 7 dias

## Comandos e estados

| Comando | Estado |
|---|---|
| `pnpm lint` | verde |
| `pnpm build` | verde |
| `pnpm test` | verde |
| `pnpm test:e2e` | verde |

## Evidências

- Lint: 2 erros de formatação em `src/components/WeatherCard.tsx` e `src/components/WeatherCard.test.tsx`.
- Build: concluído com sucesso pelo Vite.
- Vitest: 24 testes aprovados em 6 arquivos.
- Primeira revalidação Playwright: bloqueada por bibliotecas do sistema; após instalar NSPR, NSS, ATK, X11, GBM e ALSA, 5 testes passaram.
- Validação SDD: feedback faltante e referência explícita de `CA5.2` ausente na evidência de serviço.

## Critérios afetados

CA5.1, CA5.2 e CA5.3 não tiveram revalidação Playwright nesta execução. A falha de ambiente impede confirmar os critérios no E2E; as evidências de componente e serviço já cobrem a implementação.

## Decisão de planejamento

Primeiro corrigir apenas a formatação apontada pelo Biome, adicionar o ancoramento completo de F5 na evidência de serviço e registrar as dependências do Chromium. Depois repetir lint, build, unitários, E2E e validação SDD antes de concluir as tasks T9-T11.

## Artefatos alterados

- `feedback/7-day-forecast-loop.md`
- `plans/weather-app-plan.md`
- `src/services/weather.test.ts`
- `src/components/WeatherCard.tsx`
- `src/components/WeatherCard.test.tsx`

## Resultado da revalidação

Os quatro comandos foram reexecutados. Lint, build e unitários passaram; o Playwright passou com 5/5 testes. Os critérios CA5.1, CA5.2 e CA5.3 foram validados pelo componente, pelo serviço e pela jornada E2E.

## Feedback do review

- Diagnóstico: `fetchWeather` solicita `forecast_days=7`, mas o contrato da
  resposta não é protegido contra arrays com quantidade ou índices divergentes.
  Isso pode permitir que a apresentação renderize menos ou mais entradas do
  que o contrato de CA5.1 exige exatamente sete dias.
- Comandos afetados: `pnpm test`, `pnpm test:e2e`,
  `pnpm validate:sdd full`.
- Decisão: tratar a lacuna como um incremento incremental. Primeiro atualizar
  o plano e criar uma task focada em normalizar o conteúdo diário a exatamente
  sete entradas na fronteira do serviço. Somente depois implementar e testar.

- Feedback da primeira revalidação: o teste de parâmetros devolvia uma resposta
  vazia `{}` e passou a ser rejeitado pela nova validação diária. Ajustar o
  fixture desse teste para sete entradas válidas; não remover a validação.

- Feedback adicional: o lote completo ficou vermelho no lint por formatação
  do novo mock em `src/services/weather.test.ts`. Aplicar o formato do Biome
  e repetir lint, build, testes, E2E e validações SDD.
