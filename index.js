// Importa o Express
const express = require('express')

// Cria a aplicação
const app = express()

// Porta do servidor
const port = 3000

// Configura o EJS
app.set('view engine', 'ejs')

// Arquivos estáticos
app.use(express.static('public'))

// Processa dados do formulário
app.use(express.urlencoded({ extended: true }))

// Rota GET - Exibe o formulário
app.get('/', (req, res) => {
    res.render('autonomia', { distancia: null })
})

// Rota POST - Calcula a autonomia
app.post('/', (req, res) => {

    const consumo = Number(req.body.consumo)
    const energia = Number(req.body.energia)

    const distancia = consumo * energia

    res.render('autonomia', { distancia })
})

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})