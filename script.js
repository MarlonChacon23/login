function validar() {
    const userField = document.getElementById('user').value;
    const passField = document.getElementById('pass').value;
    const msg = document.getElementById('mensaje');

    const loginSection = document.getElementById('login-section');
    const dashboard = document.getElementById('main-dashboard');

    // Credenciales para la práctica
    const ADMIN_USER = "admin";
    const ADMIN_PASS = "12345";

    if (userField === ADMIN_USER && passField === ADMIN_PASS) {
        // Transición al Dashboard
        loginSection.style.display = 'none';
        dashboard.style.display = 'flex';
        console.log("ACCESO AUTORIZADO: Cargando terminal de seguridad...");
    } else {
        msg.style.color = "#ffb3ba";
        msg.innerText = "ACCESO DENEGADO: Token inválido";
        document.getElementById('pass').value = "";
    }
}