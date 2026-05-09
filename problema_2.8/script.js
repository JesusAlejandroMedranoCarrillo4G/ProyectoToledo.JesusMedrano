function calcular() {
    const distancia = parseFloat(document.getElementById('distancia').value);
    const velocidad = parseFloat(document.getElementById('velocidad').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(distancia) || isNaN(velocidad) || distancia <= 0 || velocidad <= 0) {
        resultado.innerHTML = '⚠️ Por favor ingresa valores válidos mayores a 0';
        resultado.classList.add('show');
        return;
    }
    
    // Tiempo = Distancia / Velocidad
    const tiempoHoras = distancia / velocidad;
    const horas = Math.floor(tiempoHoras);
    const minutos = Math.round((tiempoHoras - horas) * 60);
    
    resultado.innerHTML = `
        <strong>Resultado:</strong><br>
        Distancia: ${distancia} km<br>
        Velocidad: ${velocidad} km/h<br>
        Tiempo = ${distancia} ÷ ${velocidad}<br>
        <span style="font-size: 1.5rem; color: #2ecc71;">
            ${tiempoHoras.toFixed(2)} horas<br>
            (${horas}h ${minutos}min)
        </span>
    `;
    resultado.classList.add('show');
}
