async function testAPI() {
    const resultDiv = document.getElementById('result');
    const button = document.getElementById('testBtn');
    
    button.disabled = true;
    button.textContent = 'Cargando...';
    resultDiv.textContent = '';
    
    try {
        const response = await fetch('/api/hello');
        const data = await response.json();
        
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `
            <strong>Respuesta de la API:</strong><br>
            ${JSON.stringify(data, null, 2)}
        `;
    } catch (error) {
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `<strong style="color: red;">Error:</strong> ${error.message}`;
    } finally {
        button.disabled = false;
        button.textContent = 'Probar API';
    }
}
