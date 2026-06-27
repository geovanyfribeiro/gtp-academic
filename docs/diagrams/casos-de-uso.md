# Diagrama de Casos de Uso

```text
                    ┌───────────────────────────────────────┐
                    │           GTP — Sistema               │
                    │                                       │
   ┌────────────┐   │  ( Autenticar-se )                    │
   │  Gestor /  │──▶│  ( Manter Cadastros Mestres )         │
   │   Admin    │   │  ( Manter Colaboradores )             │
   └────────────┘   │  ( Registrar ASO )                    │
                    │  ( Registrar Certificados )           │
                    │  ( Visualizar Dashboard )             │
                    │  ( Gerar Carteirinha Digital )        │
                    │  ( Exportar Relatórios )              │
                    │                                       │
   ┌────────────┐   │  ( Verificar Carteirinha via QR )     │
   │ Verificador│──▶│  ( Verificar Certificado via QR )     │
   │  Externo   │   │                                       │
   └────────────┘   └───────────────────────────────────────┘
```

## Observações

- Os casos de uso do **Verificador Externo** são sempre de **leitura** e **sem autenticação**.
- Os casos de uso do **Gestor/Admin** exigem autenticação e estão sujeitos às políticas de autorização do backend.
