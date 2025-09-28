# Tutorial Node.js + TypeScript + Drizzle ORM + PostgreSQL + Docker

Este é um projeto tutorial para aprender a usar Node.js com TypeScript, Drizzle ORM, PostgreSQL e Docker.

## 🚀 Como começar

### 1. Instalar dependências

```bash
npm install
```

### 2. Subir o banco PostgreSQL com Docker

```bash
docker-compose up -d
```

Isso irá criar um container PostgreSQL com:
- Database: `tutorial_db`
- Usuário: `tutorial_user` 
- Senha: `tutorial_password`
- Porta: `5432`

### 3. Gerar e aplicar as migrações

```bash
# Gerar arquivos de migração
npm run db:generate

# Aplicar migrações no banco
npm run db:migrate
```

### 4. Executar a aplicação

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm start
```

## 📁 Estrutura do projeto

```
projeto/
├── src/
│   ├── types/
│   │   └── env.d.ts      # Tipagem das variáveis de ambiente
│   ├── db.ts             # Configuração da conexão com o banco
│   ├── schema.ts         # Definição das tabelas (schema) com types
│   └── index.ts          # Arquivo principal da aplicação
├── dist/                 # Build TypeScript (gerado automaticamente)
├── migrations/           # Arquivos de migração gerados automaticamente
├── docker-compose.yml
├── drizzle.config.js     # Configuração do Drizzle Kit
├── tsconfig.json         # Configuração do TypeScript
├── package.json
└── .env                 # Variáveis de ambiente
```

## 🗄️ Schema da tabela Users

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);
```

## 🔧 Scripts disponíveis

- `npm run dev` - Executar em modo desenvolvimento com watch e hot reload
- `npm run build` - Compilar TypeScript para JavaScript
- `npm start` - Executar versão compilada
- `npm run db:generate` - Gerar migrações baseadas no schema
- `npm run db:migrate` - Aplicar migrações no banco
- `npm run db:push` - Sincronizar schema diretamente (desenvolvimento)
- `npm run db:studio` - Abrir Drizzle Studio (GUI para o banco)

## 📚 O que você aprendeu

1. **Configuração do ambiente** com Docker Compose
2. **TypeScript** com configuração completa e tipagem forte
3. **Conexão com PostgreSQL** usando pg e pool de conexões tipado
4. **Definição de schema** com Drizzle ORM e inferência de tipos
5. **Migrações automáticas** com Drizzle Kit
6. **Operações básicas** de CRUD (Create, Read) com type safety
7. **Estrutura de projeto** organizada e escalável
8. **Type inference** automática para modelos do banco
9. **Tratamento de erros** tipado

## 🎯 Recursos TypeScript incluídos

- **Tipagem completa** do banco de dados
- **Type inference** automática com `$inferSelect` e `$inferInsert`
- **Variáveis de ambiente tipadas**
- **Error handling** com type guards
- **Configuração strict** do TypeScript
- **Hot reload** com tsx watch
- **Source maps** para debugging

## 🔍 Próximos passos

- Adicionar mais tabelas e relacionamentos tipados
- Implementar operações de UPDATE e DELETE
- Criar rotas com Express.js + TypeScript
- Adicionar validações com Zod
- Implementar autenticação JWT tipada
- Adicionar testes unitários com Jest/Vitest

## 🐳 Comandos Docker úteis

```bash
# Ver logs do container
docker-compose logs postgres

# Parar os containers
docker-compose down

# Remover volumes (limpar dados)
docker-compose down -v

# Entrar no container do PostgreSQL
docker exec -it drizzle_postgres psql -U tutorial_user -d tutorial_db
```

## 🎨 Exemplo de uso dos tipos

```typescript
import { User, InsertUser } from './schema.js';

// Tipo para inserir usuário (sem campos auto-gerados)
const userData: InsertUser = {
  name: 'João Silva',
  email: 'joao@exemplo.com'
};

// Tipo completo do usuário (com todos os campos)
const user: User = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  name: 'João Silva',
  email: 'joao@exemplo.com',
  createdAt: new Date(),
  updatedAt: new Date()
};
```