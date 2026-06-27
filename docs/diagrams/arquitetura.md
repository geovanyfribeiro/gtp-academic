# Diagrama de Arquitetura

```text
┌────────────────────────────────────────────────────────────┐
│                  Navegador (Cliente Web)                   │
│                                                            │
│   Rotas Públicas                Rotas Autenticadas         │
│   ───────────────               ────────────────────       │
│   /                             /dashboard                 │
│   /auth                         /colaboradores             │
│   /verificar-certificados/:id   /treinamentos              │
│   /validacao/certificado/:n     /certificados              │
│                                 /aso  /carteirinha  ...    │
│                                                            │
│   React 19 · TanStack Router · TanStack Query · Tailwind   │
└───────────────────────────┬────────────────────────────────┘
                            │  HTTPS
                            ▼
┌────────────────────────────────────────────────────────────┐
│        Servidor de Aplicação (SSR — TanStack Start)        │
│   Renderização inicial · Servir bundle · Páginas públicas  │
└───────────────────────────┬────────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────────┐
│                    Backend Gerenciado                      │
│                                                            │
│   PostgreSQL (RLS)   ·   Autenticação   ·   Storage        │
│                                                            │
│   Endpoints de leitura pública projetados (somente dados   │
│   não sensíveis) para verificação via QR Code.             │
└────────────────────────────────────────────────────────────┘
```

## Notas

- A separação **rotas públicas × autenticadas** é aplicada por um *layout gate* no roteador.
- Leituras públicas (QR Code) **não** acessam diretamente as tabelas; passam por endpoints de leitura com projeção mínima.
- O armazenamento de arquivos (logos, fotos, anexos) é segregado por *buckets* com políticas de acesso próprias.
