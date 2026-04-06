import { registrarDestino, mostrarItinerario } from './viajes.js';

// Registrar viajes con número de personas
registrarDestino("Paris", "2025-06-01", "Avion", 2);
registrarDestino("Londres", "2025-07-15", "Tren", 4); // Aplica descuento
registrarDestino("Tokyo", "2025-09-10", "Avion", 1);

mostrarItinerario();