function calcular() {
    const pesos = parseFloat(document.getElementById('pesos').value);
    const tipoCambio = parseFloat(document.getElementById('tipoCambio').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(pesos) || isNaN(tipoCambio) || pesos < 0 || tipoCambio <= 0) {
        resultado.innerHTML = '⚠️ Por favor ingresa valores válidos';
        resultado.classList.add('show');
        return;
    }
    
    const dolares = pesos / tipoCambio;
    
    resultado.innerHTML = `
        <strong>Resultado:</strong><br>
        $${pesos.toFixed(2)} MXN ÷ ${tipoCambio.toFixed(2)}<br>
        <span style="font-size: 1.5rem; color: #11998e;">= $${dolares.toFixed(2)} USD</span>
    `;
    resultado.classList.add('show');
}
