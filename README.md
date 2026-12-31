# Testes com JUnit e Mockito em Sistema de Condomínio

## Configuração do backend

Defina antes de iniciar ou testar o `condapi`:

- `DB_PASSWORD`: senha do PostgreSQL (opcionais: `DB_URL` e `DB_USERNAME`)
- `JWT_SECRET`: chave em Base64 com pelo menos 64 bytes, por exemplo a saída de `openssl rand -base64 64`
