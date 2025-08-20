const { exec } = require('child_process');
const { spawn } = require('child_process');

console.log('🚀 Iniciando monitoramento de logs do Docker...\n');

// Função para executar comandos Docker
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

// Função para mostrar logs de um serviço específico
function showServiceLogs(serviceName, color = '\x1b[36m') {
    const reset = '\x1b[0m';
    const timestamp = new Date().toLocaleTimeString();
    
    console.log(`${color}[${timestamp}] 📋 Logs do ${serviceName}:${reset}`);
    
    const dockerLogs = spawn('docker-compose', ['logs', '-f', '--tail=50', serviceName], {
        stdio: ['ignore', 'pipe', 'pipe']
    });

    dockerLogs.stdout.on('data', (data) => {
        const lines = data.toString().split('\n');
        lines.forEach(line => {
            if (line.trim()) {
                console.log(`${color}[${serviceName}]${reset} ${line}`);
            }
        });
    });

    dockerLogs.stderr.on('data', (data) => {
        const lines = data.toString().split('\n');
        lines.forEach(line => {
            if (line.trim()) {
                console.log(`${color}[${serviceName} - ERROR]${reset} ${line}`);
            }
        });
    });

    return dockerLogs;
}

// Função principal
async function main() {
    try {
        // Verificar se os containers estão rodando
        console.log('🔍 Verificando status dos containers...\n');
        
        const containers = await runCommand('docker-compose ps');
        console.log(containers);
        
        console.log('\n📊 Iniciando monitoramento de logs...\n');
        console.log('Pressione Ctrl+C para parar o monitoramento\n');
        
        // Mostrar logs de todos os serviços importantes
        const services = [
            { name: 'app', color: '\x1b[32m' },      // Verde para a aplicação
            { name: 'postgres', color: '\x1b[34m' }, // Azul para PostgreSQL
            { name: 'redis', color: '\x1b[31m' },    // Vermelho para Redis
            { name: 'kafka', color: '\x1b[35m' },    // Magenta para Kafka
            { name: 'zookeeper', color: '\x1b[33m' } // Amarelo para Zookeeper
        ];
        
        services.forEach(service => {
            showServiceLogs(service.name, service.color);
        });
        
    } catch (error) {
        console.error('❌ Erro ao executar o script:', error.message);
        process.exit(1);
    }
}

// Tratamento de interrupção
process.on('SIGINT', () => {
    console.log('\n\n🛑 Parando monitoramento de logs...');
    process.exit(0);
});

main();
