// Se ejecuta después de cada Write
module.exports = async ({ tool, filePath }) => {
  if (tool === 'Write' && filePath.endsWith('.js')) {
    const { execSync } = require('child_process');
    
    console.log(`🔍 Ejecutando ESLint en ${filePath}...`);
    
    try {
      execSync(`npx eslint --fix ${filePath}`);
      console.log('✅ Linting completado');
    } catch (error) {
      console.log('⚠️ Errores de lint encontrados');
      return { warning: error.stdout.toString() };
    }
  }
};