function calcular() {
    const anioNacimiento = parseInt(document.getElementById('anioNacimiento').value);
    const resultado = document.getElementById('resultado');
    const anioActual = new Date().getFullYear();
    
    if (isNaN(anioNacimiento) || anioNacimiento < 1900 || anioNacimiento > anioActual) {
        resultado.innerHTML = '⚠️ Por favor ingresa un año válido';
        resultado.classList.add('show');
        return;
    }
    
    const edad = anioActual - anioNacimiento;
    
    resultado.innerHTML = `
        <strong>Resultado:</strong><br>
        Año actual: ${anioActual}<br>
        Año de nacimiento: ${anioNacimiento}<br>
        <span style="font-size: 1.5rem; color: #f5576c;">Edad: ${edad} años</span>
    `;
    resultado.classList.add('show');
}
