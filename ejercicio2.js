/*
2. Conversión a ES6+
Cambios realizados:
var → let o const

Funciones tradicionales → arrow functions

Template literals

Parámetros por defecto (opcional) */
// app.js (versión ES6+ sin módulos aún)

const destinos = []; // const porque la referencia al array no cambia

const registrarDestino = (destino, fecha, transporte) => {
    destinos.push({ destino, fecha, transporte });
};

const calcularCosto = (destino, transporte) => {
    let costoBase = 0;
    switch (destino) {
        case "Paris": costoBase = 500; break;
        case "Londres": costoBase = 400; break;
        case "New York": costoBase = 600; break;
        default: costoBase = 300;
    }

    let costoTransporte = 0;
    switch (transporte) {
        case "Avion": costoTransporte = 200; break;
        case "Tren": costoTransporte = 100; break;
        default: costoTransporte = 50;
    }

    return costoBase + costoTransporte;
};

const mostrarItinerario = () => {
    destinos.forEach(viaje => {
        const costo = calcularCosto(viaje.destino, viaje.transporte);
        console.log(`Destino: ${viaje.destino}, Fecha: ${viaje.fecha}, Transporte: ${viaje.transporte}, Costo: $${costo}`);
    });
};

// Uso
registrarDestino("Paris", "2025-06-01", "Avion");
registrarDestino("Londres", "2025-07-15", "Tren");
mostrarItinerario();