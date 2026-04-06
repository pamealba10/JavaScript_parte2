// viajes.js
export const destinos = [];  // Exportado para posible acceso externo

export const registrarDestino = (destino, fecha, transporte) => {
    destinos.push({ destino, fecha, transporte });
};

export const calcularCosto = (destino, transporte) => {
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

export const mostrarItinerario = () => {
    destinos.forEach(viaje => {
        const costo = calcularCosto(viaje.destino, viaje.transporte);
        console.log(`Destino: ${viaje.destino}, Fecha: ${viaje.fecha}, Transporte: ${viaje.transporte}, Costo: $${costo}`);
    });
};