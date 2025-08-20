# 🚀 Setup do Notification System

## 📋 Pré-requisitos

- Node.js 18+ ou 20+
- Docker e Docker Compose
- PostgreSQL
- Redis
- Apache Kafka

## 🔧 Configuração Inicial

### 1. Clone o repositório
```bash
git clone <repository-url>
cd notification-system
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
# Copie o arquivo de exemplo
cp env.example .env

# Edite o arquivo .env com suas configurações
nano .env
```

### 4. Configure o banco de dados
```bash
# Execute as migrações
npm run migration:run

# Execute os seeds (se houver)
npm run seed
```

### 5. Inicie os serviços
```bash
# Inicie o Kafka, Redis e PostgreSQL
docker-compose up -d

# Inicie a aplicação
npm run start:dev
```

## 📁 Arquivos de Configuração

### `.gitignore`
- Ignora arquivos desnecessários do Git
- Inclui: `node_modules/`, `.env`, `dist/`, logs, etc.

### `.dockerignore`
- Otimiza o build do Docker
- Exclui arquivos desnecessários do contexto Docker

### `env.example`
- Template com todas as variáveis de ambiente
- Documenta todas as configurações necessárias

### `.env`
- Arquivo local com suas configurações
- **NUNCA** commite este arquivo no Git

## 🔐 Variáveis de Ambiente Importantes

### Kafka
```env
KAFKA_CLIENT_ID=notification-system
KAFKA_BROKERS=localhost:9092
KAFKA_GROUP_ID=notification-consumers
```

### Database
```env
DATABASE_URL=postgresql://username:password@localhost:5432/notification_system
```

### Email (Resend)
```env
RESEND_API_KEY=your_resend_api_key_here
EMAIL_FROM=noreply@yourdomain.com
```

### JWT
```env
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
```

## 🐳 Docker

### Build da imagem
```bash
docker build -t notification-system .
```

### Executar com Docker Compose
```bash
docker-compose up -d
```

### Ver logs
```bash
docker-compose logs -f notification-system
```

## 🧪 Testes

### Executar testes
```bash
# Todos os testes
npm test

# Testes em modo watch
npm run test:watch

# Testes de cobertura
npm run test:cov

# Testes e2e
npm run test:e2e
```

## 📊 Monitoramento

### Health Check
```bash
curl http://localhost:3000/health
```

### Métricas
```bash
curl http://localhost:3000/metrics
```

## 🔍 Debugging

### Logs
```bash
# Ver logs da aplicação
npm run start:dev

# Ver logs do Docker
docker-compose logs -f
```

### Database
```bash
# Conectar ao PostgreSQL
psql postgresql://username:password@localhost:5432/notification_system
```

## 🚀 Deploy

### Produção
```bash
# Build para produção
npm run build

# Iniciar em produção
npm run start:prod
```

### Docker Production
```bash
# Build da imagem de produção
docker build -f Dockerfile.prod -t notification-system:prod .

# Executar em produção
docker run -d -p 3000:3000 notification-system:prod
```

## 📚 Comandos Úteis

```bash
# Limpar cache
npm run clean

# Lint
npm run lint

# Lint e fix
npm run lint:fix

# Type check
npm run type-check

# Build
npm run build

# Start development
npm run start:dev

# Start production
npm run start:prod
```

## 🆘 Troubleshooting

### Problemas comuns

1. **Porta já em uso**
   ```bash
   # Verificar processos na porta 3000
   lsof -i :3000
   
   # Matar processo
   kill -9 <PID>
   ```

2. **Kafka não conecta**
   ```bash
   # Verificar se o Kafka está rodando
   docker-compose ps
   
   # Reiniciar Kafka
   docker-compose restart kafka
   ```

3. **Database não conecta**
   ```bash
   # Verificar se o PostgreSQL está rodando
   docker-compose ps
   
   # Verificar logs
   docker-compose logs postgres
   ```

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Consulte a documentação
- Verifique os logs da aplicação
