function calcular() {
    const metros = parseFloat(document.getElementById('metros').value);
    const costoM2 = parseFloat(document.getElementById('costoM2').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(metros) || isNaN(costoM2) || metros <= 0 || costoM2 <= 0) {
        resultado.innerHTML = '⚠️ Por favor ingresa valores válidos mayores a 0';
        resultado.classList.add('show');
        return;
    }
    
    const presupuesto = metros * costoM2;
    
    resultado.innerHTML = `
        <strong>📋 PRESUPUESTO</strong><br><br>
        Área a pintar: ${metros.toFixed(2)} m²<br>
        Costo por m²: $${costoM2.toFixed(2)}<br>
        <hr style="margin: 15px 0; border: 1px solid #ddd;">
        <span style="font-size: 1.5rem; color: #fa709a;">Total: $${presupuesto.toFixed(2)}</span>
    `;
    resultado.classList.add('show');
}
