const readline = require('readline')

const rl  = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Informe a porta do servidor: ', (porta) => {
rl.question('Informe o ambiente (dev/prod):', (ambiente) => {
    console.log('Inicializando servidor na porta', porta, '[Modo:[',ambiente,']'),    
    rl.close()
})})


