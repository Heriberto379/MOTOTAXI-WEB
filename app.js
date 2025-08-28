let conductores = JSON.parse(localStorage.getItem("conductores")) || [];

const colonias = ["ZARAGOZA", "MARAVILLAS", "BUENA VISTA", "EL DANUBIO", "BENITO JUAREZ", "EL EDEN"];
const preciosColonias = { "MARAVILLAS": 100, "BUENA VISTA": 60, "EL DANUBIO": 60, "BENITO JUAREZ":60, "EL EDEN":120 };

function mostrarConductores() {
  const contenedor = document.getElementById("conductoresList");
  contenedor.innerHTML = "";

  conductores.forEach((c, index) => {
    const coloniaOptions = colonias.map(col => `<option value="${col}">${col}</option>`).join("");

    const div = document.createElement("div");
    div.classList.add("conductor");

    div.innerHTML = `
      <img src="${c.foto}" alt="Foto Conductor">
      <div class="info">
        <h3>${c.nombre}</h3>
        <p>${c.moto}</p>
        <label>Colonia destino:</label>
        <select id="colonia${index}" onchange="actualizarPrecio(${index})">
          ${coloniaOptions}
        </select>
        <p id="precio${index}">Precio: $${preciosColonias[colonias[0]]}</p>
        <div class="actions">
          <a href="#" class="btn whatsapp" onclick="pedirViaje('${c.numero}','${c.nombre}','colonia${index}')">Pedir por WhatsApp</a>
          <a href="tel:+${c.numero}" class="btn llamar">Llamar</a>
          <a href="#" class="btn eliminar" onclick="eliminarConductor(${index})">Eliminar</a>
        </div>
      </div>
    `;
    contenedor.appendChild(div);
  });
}

function actualizarPrecio(index) {
  const colonia = document.getElementById(`colonia${index}`).value;
  document.getElementById(`precio${index}`).innerText = `Precio: $${preciosColonias[colonia]}`;
}

function pedirViaje(numero, nombre, selectId) {
  const colonia = document.getElementById(selectId).value;
  const precio = preciosColonias[colonia];
  const mensaje = `Hola ${nombre}, quiero un viaje a la colonia ${colonia}. Precio: $${precio}`;
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`, "_blank");
}

function agregarConductor() {
  const nombre = document.getElementById("nombre").value;
  const moto = document.getElementById("moto").value;
  const numero = document.getElementById("numero").value;
  const fotoInput = document.getElementById("foto");

  if (!nombre || !moto || !numero) {
    alert("Por favor llena todos los campos");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const fotoData = e.target.result;
    conductores.push({ nombre, moto, numero, foto: fotoData });
    localStorage.setItem("conductores", JSON.stringify(conductores));
    mostrarConductores();
    document.getElementById("nombre").value = "";
    document.getElementById("moto").value = "";
    document.getElementById("numero").value = "";
    document.getElementById("foto").value = "";
  };

  if (fotoInput.files[0]) {
    reader.readAsDataURL(fotoInput.files[0]);
  } else {
    conductores.push({ nombre, moto, numero, foto: "https://via.placeholder.com/80" });
    localStorage.setItem("conductores", JSON.stringify(conductores));
    mostrarConductores();
  }
}

function eliminarConductor(index) {
  if(confirm(`¿Deseas eliminar al conductor ${conductores[index].nombre}?`)) {
    conductores.splice(index, 1);
    localStorage.setItem("conductores", JSON.stringify(conductores));
    mostrarConductores();
  }
}

mostrarConductores();