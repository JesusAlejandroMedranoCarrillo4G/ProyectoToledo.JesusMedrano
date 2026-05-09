function calcular() {
    const base = parseFloat(document.getElementById('base').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
        resultado.innerHTML = '⚠️ Por favor ingresa valores válidos mayores a 0';
        resultado.classList.add('show');
        return;
    }
    
    const area = (base * altura) / 2;
    
    resultado.innerHTML = `
        <strong>Resultado:</strong><br>
        Área = (${base} × ${altura}) / 2<br>
        <span style="font-size: 1.5rem; color: #667eea;">Área = ${area.toFixed(2)} unidades²</span>
    `;
    resultado.classList.add('show');
}
