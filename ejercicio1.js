// app.js (versión antigua)
// 1. Código original (estilo pre-ES6)

var destinos = [];

function registrarDestino(destino, fecha, transporte) {
    destinos.push({
        destino: destino,
        fecha: fecha,
        transporte: transporte
    });
}

function calcularCosto(destino, transporte) {
    var costoBase = 0;
    if (destino === "Paris") costoBase = 500;
    else if (destino === "Londres") costoBase = 400;
    else if (destino === "New York") costoBase = 600;
    else costoBase = 300;

    var costoTransporte = 0;
    if (transporte === "Avion") costoTransporte = 200;
    else if (transporte === "Tren") costoTransporte = 100;
    else costoTransporte = 50;

    return costoBase + costoTransporte;
}

function mostrarItinerario() {
    for (var i = 0; i < destinos.length; i++) {
        var viaje = destinos[i];
        var costo = calcularCosto(viaje.destino, viaje.transporte);
        console.log("Destino: " + viaje.destino + ", Fecha: " + viaje.fecha + ", Transporte: " + viaje.transporte + ", Costo: $" + costo);
    }
}

// Ejemplo de uso
registrarDestino("Paris", "2025-06-01", "Avion");
registrarDestino("Londres", "2025-07-15", "Tren");
mostrarItinerario();