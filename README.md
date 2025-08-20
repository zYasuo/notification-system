# 🚀 Notification System

Um sistema de notificações robusto e escalável construído com NestJS, oferecendo autenticação, notificações em tempo real, processamento de eventos com Kafka e cache com Redis.

## 🛠️ Tecnologias Utilizadas

### Backend
- **NestJS** - Framework Node.js para construção de aplicações escaláveis
- **TypeScript** - Linguagem de programação tipada
- **TypeORM** - ORM para banco de dados
- **PostgreSQL** - Banco de dados relacional
- **Redis** - Cache e sessões
- **Kafka** - Processamento de eventos e mensageria
- **Socket.IO** - Comunicação em tempo real
- **JWT** - Autenticação e autorização
- **Passport** - Estratégias de autenticação
- **Resend** - Serviço de envio de emails
- **bcryptjs** - Hash de senhas

### Ferramentas de Desenvolvimento
- **ESLint** - Linting de código
- **Prettier** - Formatação de código
- **Jest** - Framework de testes
- **Docker** - Containerização
- **Docker Compose** - Orquestração de containers

## 📋 Pré-requisitos

- **Node.js** >= 22.0.0
- **npm** >= 10.0.0
- **Docker** e **Docker Compose**
- **Git**

## 🚀 Como Iniciar

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd notification-system
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Configurar variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:
```bash
cp .env.example .env
```

### 4. Iniciar com Docker (Recomendado)
```bash
# Iniciar todos os serviços
npm run docker:start

# Ou usar docker-compose diretamente
docker-compose up -d
```

### 5. Iniciar sem Docker (Desenvolvimento local)
```bash
# Instalar e configurar PostgreSQL, Redis e Kafka localmente
# Depois executar:
npm run start:dev
```

## 🐳 Comandos Docker

```bash
# Iniciar todos os serviços
npm run docker:start

# Parar todos os serviços
npm run docker:stop

# Visualizar logs
npm run docker:logs

# Diagnóstico dos containers
npm run docker:diagnose

# Rebuild dos containers
npm run docker:rebuild

# Limpar volumes e containers
npm run docker:clean

# Status dos containers
npm run docker:status
```

## 📁 Estrutura do Projeto

```
src/
├── app.module.ts              # Módulo principal da aplicação
├── main.ts                    # Ponto de entrada da aplicação
├── config/                   # Configurações
│   ├── database.config.ts    # Configuração do banco de dados
│   ├── env/                  # Configurações de ambiente
│   ├── kafka/                # Configuração do Kafka
│   └── redis/                # Configuração do Redis
├── models/                   # Modelos de dados
│   ├── entities/             # Entidades TypeORM
│   └── enums/                # Enums da aplicação
└── modules/                  # Módulos da aplicação
    ├── auth/                 # Autenticação e autorização
    ├── database/             # Configuração do banco
    ├── email/                # Serviço de email
    ├── kafka/                # Processamento de eventos
    ├── notifications/        # Sistema de notificações
    ├── users/                # Gestão de usuários
    └── websocket/            # Comunicação em tempo real
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev          # Iniciar em modo desenvolvimento
npm run start:debug        # Iniciar em modo debug
npm run start:prod         # Iniciar em modo produção

# Build
npm run build              # Build da aplicação

# Testes
npm run test               # Executar testes unitários
npm run test:watch         # Executar testes em modo watch
npm run test:cov           # Executar testes com cobertura
npm run test:e2e           # Executar testes end-to-end

# Qualidade de código
npm run lint               # Linting do código
npm run format             # Formatação do código
```

## 🌐 Portas e Serviços

| Serviço | Porta | Descrição |
|---------|-------|-----------|
| Aplicação | 3000 | API NestJS |
| PostgreSQL | 5432 | Banco de dados |
| Redis | 6379 | Cache |
| Kafka | 9092 | Mensageria |
| Kafka UI | 8080 | Interface web do Kafka |
| Redis Commander | 8081 | Interface web do Redis |

## 🔐 Autenticação

O sistema utiliza JWT (JSON Web Tokens) para autenticação:

- **Login**: `POST /auth/login`
- **Registro**: `POST /auth/register`
- **Refresh Token**: `POST /auth/refresh`

## 📨 Notificações

O sistema suporta diferentes tipos de notificações:

- **Email**: Envio de emails via Resend
- **WebSocket**: Notificações em tempo real
- **Kafka**: Processamento assíncrono de eventos

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes com cobertura
npm run test:cov

# Testes end-to-end
npm run test:e2e
```

## 📊 Monitoramento

- **Kafka UI**: http://localhost:8080
- **Redis Commander**: http://localhost:8081

## 🔧 Configuração de Ambiente

Principais variáveis de ambiente:

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=password
DATABASE_NAME=notification_system

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Kafka
KAFKA_BROKERS=localhost:9092
KAFKA_CLIENT_ID=notification-system
KAFKA_GROUP_ID=notification-consumers

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Email (Resend)
RESEND_API_KEY=your-resend-api-key
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença UNLICENSED.

## 🆘 Suporte

Para suporte, abra uma issue no repositório ou entre em contato com a equipe de desenvolvimento.
