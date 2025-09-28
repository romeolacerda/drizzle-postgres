import { db, testConnection } from './db.js';
import { users, type User, type InsertUser } from './schema.js';
import { eq } from 'drizzle-orm';

async function main(): Promise<void> {
  console.log('🚀 Iniciando aplicação...\n');

  // Testar conexão com o banco
  const isConnected = await testConnection();
  
  if (!isConnected) {
    console.error('Não foi possível conectar ao banco de dados. Verifique se o Docker está rodando.');
    process.exit(1);
  }

  console.log('\n📊 Testando operações com a tabela users...\n');

  try {
    // Definir dados do novo usuário com tipagem
    const newUserData: InsertUser = {
      name: 'João Silva',
      email: 'joao@exemplo.com'
    };

    // Inserir um usuário de exemplo
    const newUser: User[] = await db.insert(users).values(newUserData).returning();

    console.log('✅ Usuário criado:', newUser[0]);

    // Buscar todos os usuários
    const allUsers: User[] = await db.select().from(users);
    console.log('📋 Todos os usuários:', allUsers);

    // Buscar usuário por email
    const userByEmail: User[] = await db.select().from(users).where(eq(users.email, 'joao@exemplo.com'));
    console.log('🔍 Usuário encontrado por email:', userByEmail[0]);

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('❌ Erro durante as operações:', errorMessage);
  }
}

// Executar a aplicação
main().catch((error) => {
  const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
  console.error('❌ Erro fatal:', errorMessage);
  process.exit(1);
});