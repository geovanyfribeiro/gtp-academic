# GTP — Gestor de Talentos Pro (Versão Acadêmica)

> Repositório público **acadêmico**, criado exclusivamente para fins de documentação e apresentação do Trabalho de Conclusão de Curso (TCC) de Engenharia de Software.
>
> **Este repositório não contém o código-fonte completo do sistema, regras de negócio, integrações privadas, credenciais ou lógica proprietária.** Apenas artefatos de documentação, diagramas, capturas de tela e exemplos genéricos de código.

---

## 1. Descrição do Sistema

O **GTP — Gestor de Talentos Pro** é uma aplicação web desenvolvida para apoiar a **gestão de conformidade operacional, capacitação profissional e documentação corporativa** de equipes. A plataforma centraliza o ciclo de vida das informações de capacitação dos colaboradores — treinamentos, certificados, atestados de saúde ocupacional (ASO) e habilitações — e disponibiliza mecanismos públicos de verificação por meio de QR Code.

> *"Sua equipe preparada. Sua empresa em conformidade."*

## 2. Objetivo do Projeto

Demonstrar, no contexto do TCC, a aplicação prática de conceitos de Engenharia de Software — engenharia de requisitos, arquitetura, modelagem de dados, segurança e experiência do usuário — na construção de uma plataforma web moderna voltada à gestão documental de equipes operacionais.

## 3. Principais Funcionalidades

- Cadastro institucional da Empresa (dados, logo).
- Cadastro de Departamentos, Cargos/Funções e Treinamentos.
- Gestão de Colaboradores com foto, dados pessoais e indicadores de aptidão.
- Controle de ASO (Atestado de Saúde Ocupacional) com cálculo automático de validade.
- Controle de CNH para colaboradores motoristas.
- Emissão e registro de Certificados internos e externos.
- Geração de Carteirinha Digital com QR Code.
- Página pública de verificação via QR Code.
- Dashboard executivo de conformidade.
- Relatórios consolidados com filtros e ordenação.

## 4. Tecnologias Utilizadas

| Camada | Tecnologia |
|---|---|
| Frontend | React 19, TanStack Router, TanStack Query |
| SSR / Build | TanStack Start, Vite |
| Estilo | Tailwind CSS, shadcn/ui (Radix), lucide-react |
| Gráficos | Recharts |
| Backend | PostgreSQL gerenciado, autenticação e armazenamento gerenciados |
| Linguagem | TypeScript |
| Outros | jsPDF (PDF), qrcode (QR), date-fns |

## 5. Arquitetura Resumida

A aplicação segue uma arquitetura cliente-servidor com renderização híbrida (SSR + CSR), backend gerenciado e separação clara entre rotas públicas e autenticadas.

Consulte [`docs/arquitetura.md`](docs/arquitetura.md) e o diagrama em [`docs/diagrams/arquitetura.md`](docs/diagrams/arquitetura.md).

## 6. Instruções Básicas de Utilização

Como este repositório é **somente documental**, não há código executável. A utilização do sistema (na instância privada) segue o fluxo:

1. Acessar a aplicação e autenticar-se.
2. Cadastrar dados da Empresa, Departamentos, Cargos e Treinamentos.
3. Cadastrar Colaboradores e vinculá-los a Cargos/Departamentos.
4. Registrar ASOs, CNHs e Certificados.
5. Acompanhar o Dashboard de conformidade.
6. Gerar Carteirinha Digital e compartilhar via QR Code para verificação pública.

## 7. Estrutura do Repositório

```
gtp-academic/
├── README.md
├── docs/
│   ├── arquitetura.md
│   ├── modulos.md
│   ├── casos-de-uso.md
│   └── diagrams/
│       ├── arquitetura.md
│       └── casos-de-uso.md
├── database/
│   └── modelo-simplificado.md
├── screenshots/
│   ├── 01-login.png
│   ├── 02-dashboard.png
│   ├── 03-colaboradores.png
│   ├── 04-treinamentos.png
│   ├── 05-certificados.png
│   ├── 06-carteirinha.png
│   └── 07-validacao-publica.png
└── examples/
    ├── Button.tsx
    ├── EmptyState.tsx
    └── useDebounce.ts
```

## 8. Capturas de Tela

| Tela | Imagem |
|---|---|
| Login | ![Login](screenshots/01-login.png) |
| Dashboard | ![Dashboard](screenshots/02-dashboard.png) |
| Colaboradores | ![Colaboradores](screenshots/03-colaboradores.png) |
| Treinamentos | ![Treinamentos](screenshots/04-treinamentos.png) |
| Certificados | ![Certificados](screenshots/05-certificados.png) |
| Carteirinha Digital | ![Carteirinha](screenshots/06-carteirinha.png) |
| Verificação Pública | ![Validação](screenshots/07-validacao-publica.png) |

## 9. Aviso Legal

Este repositório tem caráter **estritamente acadêmico**. Marcas, identidade visual e nome do produto são utilizados apenas para fins de apresentação do TCC. O código-fonte completo, regras de negócio, integrações e dados operacionais **não** estão disponíveis publicamente.

## 10. Autor

Trabalho de Conclusão de Curso — Engenharia de Software.
