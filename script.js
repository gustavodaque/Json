async function buscar() {
    const termo = document.getElementById('busca').value;
    const res = await fetch(`http://localhost:3000/buscar?q=${encodeURIComponent(termo)}`);
    const dados = await res.json();

    const div = document.getElementById('resultados');
    div.innerHTML = '';

    if (dados.length === 0) {
        div.innerHTML = '<p>Nenhum resultado encontrado.</p>';
        return;
    }

    dados.forEach(item => {
        const el = document.createElement('div');
        el.className = 'resultado';
        el.textContent = JSON.stringify(item);
        div.appendChild(el);
    });
}
