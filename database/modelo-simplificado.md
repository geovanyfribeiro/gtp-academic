# Modelo Simplificado do Banco de Dados

> Esta visão é **didática e resumida**. Detalhes de implementação (tipos exatos, restrições, gatilhos, funções, políticas de acesso e consultas internas) **não** são apresentados.

## Entidades Principais

| Entidade | Descrição |
|---|---|
| **Empresa** | Dados institucionais da organização (registro único). |
| **Departamento** | Unidades organizacionais. |
| **Cargo** | Funções desempenhadas pelos colaboradores. |
| **Treinamento** | Catálogo de cursos e capacitações. |
| **Colaborador** | Pessoas vinculadas à organização. |
| **ASO** | Atestado de saúde ocupacional do colaborador. |
| **Certificado** | Comprovante de capacitação (interno ou externo). |
| **CargoTreinamento** | Associação entre Cargo e Treinamentos esperados. |

## Relacionamentos

```text
Empresa (1) ─── (N) Departamento
Empresa (1) ─── (N) Cargo
Departamento (1) ─── (N) Colaborador
Cargo (1) ─── (N) Colaborador
Cargo (N) ─── (N) Treinamento     [via CargoTreinamento]
Colaborador (1) ─── (N) ASO
Colaborador (1) ─── (N) Certificado
Treinamento (1) ─── (N) Certificado
```

## Descrição Resumida dos Campos

### Empresa
- Identificador, razão social, nome fantasia, contato, logotipo.

### Departamento
- Identificador, nome, status (ativo/inativo).

### Cargo
- Identificador, nome, descrição, status.

### Treinamento
- Identificador, nome, categoria, carga horária, periodicidade.

### Colaborador
- Identificador, nome, identificação funcional, dados pessoais básicos, foto, vínculo com cargo e departamento, indicadores de habilitação (quando aplicável).

### ASO
- Identificador, colaborador, data de realização, data de vencimento, observação.

### Certificado
- Identificador, colaborador, treinamento, tipo (interno/externo), data de emissão, data de validade, anexo (quando aplicável).

### CargoTreinamento
- Identificador, cargo, treinamento.

## Diagrama Entidade-Relacionamento (visão simplificada)

```text
┌──────────┐        ┌──────────────┐
│ Empresa  │        │ Departamento │◀──┐
└────┬─────┘        └──────┬───────┘   │
     │                     │           │
     ▼                     ▼           │
┌──────────┐        ┌──────────────┐   │
│  Cargo   │◀──────▶│ Colaborador  │───┘
└────┬─────┘        └──────┬───────┘
     │                     │
     │ N:N                 ├──────────────┐
     ▼                     ▼              ▼
┌──────────────┐    ┌────────────┐   ┌─────────┐
│ Treinamento  │───▶│Certificado │   │   ASO   │
└──────────────┘    └────────────┘   └─────────┘
```
