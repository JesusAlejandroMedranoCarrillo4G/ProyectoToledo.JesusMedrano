function calcular() {
    const kilometros = parseFloat(document.getElementById('kilometros').value);
    const costoKm = parseFloat(document.getElementById('costoKm').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(kilometros) || isNaN(costoKm) || kilometros <= 0 || costoKm <= 0) {
        resultado.innerHTML = '⚠️ Por favor ingresa valores válidos mayores a 0';
        resultado.classList.add('show');
        return;
    }
    
    const costoBoleto = kilometros * costoKm;
    
    resultado.innerHTML = `
        <strong>🎫 BOLETO</strong><br><br>
        Distancia: ${kilometros.toFixed(1)} km<br>
        Tarifa: $${costoKm.toFixed(2)} por km<br>
        <hr style="margin: 15px 0; border: 1px solid #ddd;">
        <span style="font-size: 1.5rem; color: #ff9a9e;">Costo: $${costoBoleto.toFixed(2)}</span>
    `;
    resultado.classList.add('show');
}
