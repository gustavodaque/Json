const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(cors());

// Função para ler arquivo JSON
function lerArquivo(caminho) {
    const dados = fs.readFileSync(caminho, 'utf8');
    return JSON.parse(dados);
}

app.get('/buscar', (req, res) => {
    const termo = req.query.q?.toLowerCase() || '';

    const dados2 = lerArquivo(__dirname + '/dados2.json');
    const dados3 = lerArquivo(__dirname + '/dados3.json');

    // Juntando os dois arquivos
    const todosDados = [...dados2, ...dados3];

    // Filtrando
    const resultados = todosDados.filter(item =>
        JSON.stringify(item).toLowerCase().includes(termo)
    );

    res.json(resultados);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
