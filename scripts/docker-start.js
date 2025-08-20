const { exec } = require('child_process');
const { spawn } = require('child_process');

console.log('🚀 Iniciando sistema de notificações com Docker...\n');

// Função para executar comandos
function runCommand(command) {
    return new Promise((resolve, reject) => {
        exec(command, (error, stdout, stderr) => {
            if (error) {
                reject(error);
                return;
            }
            resolve(stdout);
        });
    });
}

// Função para aguardar um tempo
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Função para verificar se um serviço está saudável
async function checkServiceHealth(serviceName, maxRetries = 30) {
    console.log(`🔍 Verificando saúde do serviço: ${serviceName}`);
    
    for (let i = 0; i < maxRetries; i++) {
        try {
            const result = await runCommand(`docker-compose ps ${serviceName}`);
            if (result.includes('Up') && result.includes('healthy')) {
                console.log(`✅ ${serviceName} está saudável!`);
                return true;
            }
        } catch (error) {
            // Ignora erros durante a verificação
        }
        
        console.log(`⏳ Aguardando ${serviceName} ficar saudável... (${i + 1}/${maxRetries})`);
        await wait(2000);
    }
    
    console.log(`❌ ${serviceName} não ficou saudável após ${maxRetries} tentativas`);
    return false;
}

// Função principal
async function main() {
    try {
        // Parar containers existentes
        console.log('🛑 Parando containers existentes...');
        await runCommand('docker-compose down');
        
        // Iniciar serviços de infraestrutura
        console.log('🏗️ Iniciando serviços de infraestrutura...');
        await runCommand('docker-compose up -d postgres redis zookeeper kafka');
        
        // Aguardar serviços estarem prontos
        console.log('⏳ Aguardando serviços de infraestrutura ficarem prontos...');
        
        const postgresReady = await checkServiceHealth('postgres');
        const redisReady = await checkServiceHealth('redis');
        const kafkaReady = await checkServiceHealth('kafka');
        
        if (!postgresReady || !redisReady || !kafkaReady) {
            console.log('❌ Alguns serviços de infraestrutura falharam ao inicializar');
            process.exit(1);
        }
        
        // Aguardar um pouco mais para garantir que tudo está estável
        console.log('⏳ Aguardando estabilização dos serviços...');
        await wait(5000);
        
        // Iniciar a aplicação
        console.log('🚀 Iniciando aplicação...');
        await runCommand('docker-compose up -d app');
        
        // Aguardar aplicação estar pronta
        console.log('⏳ Aguardando aplicação ficar pronta...');
        await wait(10000);
        
        // Verificar status final
        console.log('📊 Status final dos containers:');
        const status = await runCommand('docker-compose ps');
        console.log(status);
        
        console.log('\n🎉 Sistema iniciado com sucesso!');
        console.log('📱 Aplicação disponível em: http://localhost:3000');
        console.log('📊 Kafka UI disponível em: http://localhost:8080');
        console.log('🔍 Redis Commander disponível em: http://localhost:8081');
        console.log('\n📋 Para ver logs em tempo real, execute: node scripts/docker-logs.js');
        
    } catch (error) {
        console.error('❌ Erro ao iniciar o sistema:', error.message);
        process.exit(1);
    }
}

main();
