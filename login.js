document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("loginMessage");

  try {
    const respuesta = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: email,   // DummyJSON NO usa email. Usa "username"
        password: password
      }),
    });

    const data = await respuesta.json();

    if (respuesta.ok) {
      // Guarda el token
      localStorage.setItem("token", data.token);

      mensaje.textContent = "Inicio de sesión exitoso ✔";
      mensaje.style.color = "green";

      // Redirección
      setTimeout(() => {
        window.location.href = "pagina.html";
      }, 1500);
    } else {
      mensaje.textContent = "Credenciales incorrectas ❌";
      mensaje.style.color = "red";
      console.log("Error:", data);
    }

  } catch (error) {
    console.error("Error de conexión:", error);
    mensaje.textContent = "Error al conectar con el servidor.";
  }
});

