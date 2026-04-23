import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  private pool: Pool;
  private prisma: PrismaClient;

  constructor() {
    this.initializeDatabase();
  }

  private async initializeDatabase() {
    const databaseUrl = process.env.DATABASE_URL;

    // LOG 1: Verificar se a URL está sendo lida
    this.logger.log('1️⃣ DATABASE_URL lida:', databaseUrl ? '✅ Sim' : '❌ Não');

    if (!databaseUrl) {
      throw new Error('DATABASE_URL não encontrada!');
    }

    // LOG 2: Mostrar URL (escondendo a senha)
    const urlSemSenha = databaseUrl.replace(/:[^:@]*@/, ':***@');
    this.logger.log('2️⃣ URL formatada:', urlSemSenha);

    // Tenta fazer parse manual da URL
    try {
      const url = new URL(databaseUrl);
      this.logger.log('3️⃣ Parse da URL:', {
        protocol: url.protocol,
        username: url.username ? '✅' : '❌',
        password: url.password ? '✅' : '❌',
        host: url.hostname,
        port: url.port,
        database: url.pathname.replace('/', ''),
      });
    } catch (e) {
      this.logger.error('Erro ao fazer parse da URL:', e);
    }

    // Tenta criar pool de diferentes formas
    await this.tentarConexao();
  }

  private async tentarConexao() {
    // MÉTODO 1: Connection String
    try {
      this.logger.log('🔄 Tentando método 1: connectionString');
      const pool1 = new Pool({
        connectionString: process.env.DATABASE_URL,
      });

      const client1 = await pool1.connect();
      this.logger.log('✅ Método 1 funcionou!');
      client1.release();
      this.pool = pool1;

      // Configura o Prisma com adapter
      const adapter = new PrismaPg(this.pool);
      this.prisma = new PrismaClient({
        adapter,
        log: ['query', 'info', 'warn', 'error'],
      });

      return;
    } catch (error) {
      this.logger.error('❌ Método 1 falhou:', error.message);
    }

    // MÉTODO 2: Parâmetros explícitos
    try {
      this.logger.log('🔄 Tentando método 2: parâmetros explícitos');
      const pool2 = new Pool({
        host: 'localhost',
        port: 5432,
        user: 'admin',
        password: 'admin',
        database: 'deliverydev',
        max: 20,
        idleTimeoutMillis: 30000,
      });

      const client2 = await pool2.connect();
      this.logger.log('✅ Método 2 funcionou!');
      client2.release();
      this.pool = pool2;

      // Configura o Prisma com adapter
      const adapter = new PrismaPg(this.pool);
      this.prisma = new PrismaClient({
        adapter,
        log: ['query', 'info', 'warn', 'error'],
      });

      return;
    } catch (error2) {
      this.logger.error('❌ Método 2 falhou:', error2.message);
    }

    // MÉTODO 3: Fallback - Prisma sem adapter (usa DATABASE_URL direto)
    this.logger.log('🔄 Tentando método 3: Prisma sem adapter');
    this.prisma = new PrismaClient({
      log: ['query', 'info', 'warn', 'error'],
    });
  }

  async onModuleInit() {
    // Aguarda a inicialização do banco
    if (!this.prisma) {
      await this.initializeDatabase();
    }

    try {
      this.logger.log('🔄 Tentando conectar Prisma...');
      await this.prisma.$connect();
      this.logger.log('✅ Prisma conectado!');

      // Testa uma query
      const result = await this.prisma.$queryRaw`SELECT 1+1 as resultado`;
      this.logger.log('📊 Query teste executada:', result);
    } catch (error) {
      this.logger.error('❌ Erro na conexão Prisma:', error);
    }
  }

  async onModuleDestroy() {
    if (this.prisma) {
      await this.prisma.$disconnect();
    }
    if (this.pool) {
      await this.pool.end();
    }
  }

  // Getters para usar nos serviços
  get user() {
    return this.prisma?.user;
  }

  get product() {
    return this.prisma?.product;
  }

  get order() {
    return this.prisma?.order;
  }

  get client() {
    return this.prisma;
  }

  get supplier() {
    return this.prisma?.supplier;
  }
}