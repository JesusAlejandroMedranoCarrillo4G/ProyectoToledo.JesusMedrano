function calcular() {
    const horas = parseFloat(document.getElementById('horas').value);
    const tarifaHora = parseFloat(document.getElementById('tarifaHora').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(horas) || isNaN(tarifaHora) || horas <= 0 || tarifaHora <= 0) {
        resultado.innerHTML = '⚠️ Por favor ingresa valores válidos mayores a 0';
        resultado.classList.add('show');
        return;
    }
    
    // Fracciones de hora se cobran como hora completa
    const horasACobrar = Math.ceil(horas);
    const cobro = horasACobrar * tarifaHora;
    
    resultado.innerHTML = `
        <strong>Resultado:</strong><br>
        Tiempo: ${horas} horas → ${horasACobrar} hora(s) a cobrar<br>
        Tarifa: $${tarifaHora.toFixed(2)} por hora<br>
        <span style="font-size: 1.5rem; color: #4facfe;">Total: $${cobro.toFixed(2)}</span>
    `;
    resultado.classList.add('show');
}
