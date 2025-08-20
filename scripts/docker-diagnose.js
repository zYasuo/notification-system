const { exec } = require('child_process');

console.log('🔍 Diagnóstico do ambiente Docker...\n');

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

// Função para aguardar
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
    try {
        console.log('📊 Status dos containers:');
        const status = await runCommand('docker-compose ps');
        console.log(status);

        console.log('\n🌐 Verificando conectividade entre containers...');
        
        // Verificar se a aplicação consegue acessar o PostgreSQL
        console.log('\n🔍 Testando conexão com PostgreSQL...');
        try {
            const postgresTest = await runCommand('docker exec notification_app pg_isready -h postgres -p 5432');
            console.log('✅ PostgreSQL: Conectividade OK');
        } catch (error) {
            console.log('❌ PostgreSQL: Erro de conectividade');
        }

        // Verificar se a aplicação consegue acessar o Redis
        console.log('\n🔍 Testando conexão com Redis...');
        try {
            const redisTest = await runCommand('docker exec notification_app redis-cli -h redis -p 6379 ping');
            if (redisTest.includes('PONG')) {
                console.log('✅ Redis: Conectividade OK');
            } else {
                console.log('❌ Redis: Resposta inesperada');
            }
        } catch (error) {
            console.log('❌ Redis: Erro de conectividade');
        }

        // Verificar se a aplicação consegue acessar o Kafka
        console.log('\n🔍 Testando conexão com Kafka...');
        try {
            const kafkaTest = await runCommand('docker exec notification_kafka kafka-topics --bootstrap-server localhost:9092 --list');
            console.log('✅ Kafka: Conectividade OK');
            console.log('📋 Tópicos disponíveis:');
            console.log(kafkaTest);
        } catch (error) {
            console.log('❌ Kafka: Erro de conectividade');
        }

        // Verificar logs de erro da aplicação
        console.log('\n📋 Últimos logs de erro da aplicação:');
        try {
            const appLogs = await runCommand('docker-compose logs --tail=20 app | grep -i error');
            if (appLogs.trim()) {
                console.log(appLogs);
            } else {
                console.log('✅ Nenhum erro encontrado nos logs recentes');
            }
        } catch (error) {
            console.log('ℹ️ Nenhum erro encontrado');
        }

        // Verificar uso de recursos
        console.log('\n💾 Uso de recursos dos containers:');
        const resources = await runCommand('docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}"');
        console.log(resources);

        console.log('\n🎯 Diagnóstico concluído!');
        console.log('\n💡 Dicas para resolver problemas:');
        console.log('   - Se algum serviço não está saudável, execute: npm run docker:rebuild');
        console.log('   - Para ver logs em tempo real: npm run docker:logs');
        console.log('   - Para parar tudo: npm run docker:stop');
        console.log('   - Para limpar volumes: npm run docker:clean');

    } catch (error) {
        console.error('❌ Erro durante o diagnóstico:', error.message);
        process.exit(1);
    }
}

main();
