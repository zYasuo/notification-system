const { execSync } = require('child_process');

console.log('🛑 Parando ambiente de desenvolvimento...');

// Parar containers
try {
  execSync('docker-compose down', { stdio: 'inherit' });
  console.log('✅ Ambiente parado com sucesso!');
} catch (error) {
  console.log('⚠️  Erro ao parar containers:', error.message);
}

console.log('');
console.log('💡 Para remover volumes também, use: npm run docker:clean');
