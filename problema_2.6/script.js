function calcular() {
    const catetoA = parseFloat(document.getElementById('catetoA').value);
    const catetoB = parseFloat(document.getElementById('catetoB').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(catetoA) || isNaN(catetoB) || catetoA <= 0 || catetoB <= 0) {
        resultado.innerHTML = '⚠️ Por favor ingresa valores válidos mayores a 0';
        resultado.classList.add('show');
        return;
    }
    
    // C² = A² + B²
    // C = √(A² + B²)
    const hipotenusa = Math.sqrt(Math.pow(catetoA, 2) + Math.pow(catetoB, 2));
    
    resultado.innerHTML = `
        <strong>Resultado:</strong><br>
        C² = ${catetoA}² + ${catetoB}²<br>
        C² = ${Math.pow(catetoA, 2).toFixed(2)} + ${Math.pow(catetoB, 2).toFixed(2)}<br>
        C = √${(Math.pow(catetoA, 2) + Math.pow(catetoB, 2)).toFixed(2)}<br>
        <span style="font-size: 1.5rem; color: #a18cd1;">Hipotenusa = ${hipotenusa.toFixed(4)}</span>
    `;
    resultado.classList.add('show');
}
