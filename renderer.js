let vehiculos = [];
let indiceEditar = -1;

const btnGuardar = document.getElementById("btnGuardar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnReporte = document.getElementById("btnReporte");

btnGuardar.addEventListener("click", () => {

    const codigo = document.getElementById("codigo").value.trim();
    const marca = document.getElementById("marca").value.trim();
    const modelo = document.getElementById("modelo").value.trim();
    const anio = parseInt(document.getElementById("anio").value);
    const precio = parseFloat(document.getElementById("precio").value);

    if (
        codigo === "" ||
        marca === "" ||
        modelo === "" ||
        isNaN(anio) ||
        isNaN(precio)
    ) {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (anio < 2000) {
        alert("No se permiten años menores a 2000");
        return;
    }

    if (precio <= 0) {
        alert("El precio debe ser mayor que cero");
        return;
    }

    const vehiculo = {
        codigo,
        marca,
        modelo,
        anio,
        precio
    };

    if (indiceEditar === -1) {
        vehiculos.push(vehiculo);
    } else {
        vehiculos[indiceEditar] = vehiculo;
        indiceEditar = -1;
        btnGuardar.textContent = "Guardar Vehículo";
    }

    limpiarCampos();
    mostrarVehiculos();
});

function mostrarVehiculos() {

    const tabla = document.getElementById("tablaVehiculos");

    tabla.innerHTML = "";

    vehiculos.forEach((vehiculo, index) => {

        tabla.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${vehiculo.codigo}</td>
                <td>${vehiculo.marca}</td>
                <td>${vehiculo.modelo}</td>
                <td>${vehiculo.anio}</td>
                <td>L. ${vehiculo.precio.toLocaleString('es-HN',{
                    minimumFractionDigits:2
                })}</td>

                <td>
                    <button onclick="editarVehiculo(${index})">
                        Editar
                    </button>

                    <button onclick="eliminarVehiculo(${index})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    actualizarResumen();
}

window.editarVehiculo = function(index){

    const vehiculo = vehiculos[index];

    document.getElementById("codigo").value =
        vehiculo.codigo;

    document.getElementById("marca").value =
        vehiculo.marca;

    document.getElementById("modelo").value =
        vehiculo.modelo;

    document.getElementById("anio").value =
        vehiculo.anio;

    document.getElementById("precio").value =
        vehiculo.precio;

    indiceEditar = index;

    btnGuardar.textContent =
        "Actualizar Vehículo";
};

window.eliminarVehiculo = function(index){

    if(confirm("¿Desea eliminar este vehículo?")){

        vehiculos.splice(index,1);

        mostrarVehiculos();
    }
};

function actualizarResumen(){

    document.getElementById("totalVehiculos")
        .textContent = vehiculos.length;

    let total = 0;

    vehiculos.forEach(v => {
        total += v.precio;
    });

    document.getElementById("valorInventario")
        .textContent = total.toLocaleString(
            "es-HN",
            {
                minimumFractionDigits:2
            }
        );
}

btnLimpiar.addEventListener("click", () => {

    limpiarCampos();

    indiceEditar = -1;

    btnGuardar.textContent =
        "Guardar Vehículo";
});

function limpiarCampos(){

    document.getElementById("codigo").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    document.getElementById("anio").value = "";
    document.getElementById("precio").value = "";
}

mostrarVehiculos();