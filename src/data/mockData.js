// src/data/mockData.js
export const mockPets = [
  {
    id: 1,
    name: "Firulais",
    breed: "Labrador Retriever",
    age: 3,
    species: "Perro",
    weight: 25.5,
    birthDate: "2021-03-15",
    allergies: "Ninguna",
    notes: "Mascota activa y juguetona",
    ownerId: 1,
    vaccines: [
      { 
        id: 1, 
        type: "Rabia", 
        date: "2024-01-15", 
        nextDate: "2025-01-15", 
        applied: true,
        veterinarian: "Dr. Pérez",
        notes: "Aplicada sin complicaciones"
      },
      { 
        id: 2, 
        type: "Moquillo", 
        date: "2024-01-15", 
        nextDate: "2025-01-15", 
        applied: true,
        veterinarian: "Dr. Pérez",
        notes: "Refuerzo anual"
      },
      { 
        id: 3, 
        type: "Antiparasitaria", 
        date: "2024-02-01", 
        nextDate: "2024-03-01", 
        applied: false,
        veterinarian: "",
        notes: "Próxima aplicación programada"
      },
      { 
        id: 4, 
        type: "Polivalente", 
        date: "2024-03-01", 
        nextDate: "2024-09-01", 
        applied: false,
        veterinarian: "",
        notes: "Vacuna semestral"
      }
    ],
    appointments: [
      { id: 1, date: "2024-01-15", type: "Consulta rutina", diagnosis: "Salud óptima", vet: "Dr. Pérez" },
      { id: 2, date: "2023-12-10", type: "Vacunación", diagnosis: "Vacunas aplicadas correctamente", vet: "Dr. Pérez" }
    ]
  },
  {
    id: 2,
    name: "Mishi",
    breed: "Siamés",
    age: 2,
    species: "Gato",
    weight: 4.2,
    birthDate: "2022-05-20",
    allergies: "Alergia a cierto tipo de pescado",
    notes: "Mascota tranquila, le gusta dormir",
    ownerId: 1,
    vaccines: [
      { 
        id: 1, 
        type: "Rabia", 
        date: "2024-01-10", 
        nextDate: "2025-01-10", 
        applied: true,
        veterinarian: "Dra. García",
        notes: "Buena respuesta inmunológica"
      },
      { 
        id: 2, 
        type: "Trivalente Felina", 
        date: "2024-01-10", 
        nextDate: "2025-01-10", 
        applied: true,
        veterinarian: "Dra. García",
        notes: "Completado esquema básico"
      },
      { 
        id: 3, 
        type: "Leucemia Felina", 
        date: "2024-02-15", 
        nextDate: "2024-08-15", 
        applied: false,
        veterinarian: "",
        notes: "Primera dosis pendiente"
      }
    ],
    appointments: [
      { id: 1, date: "2024-01-10", type: "Consulta rutina", diagnosis: "Peso ideal, pelaje saludable", vet: "Dra. García" }
    ]
  }
]

export const mockProducts = [
  {
    id: 1,
    name: "Vacuna Anti-Rabia",
    price: 50.00,
    stock: 10,
    category: "Medicina"
  },
  {
    id: 2,
    name: "Alimento Premium para Perros",
    price: 25.00,
    stock: 15,
    category: "Alimento"
  },
  {
    id: 3,
    name: "Juguete para Gatos",
    price: 12.00,
    stock: 20,
    category: "Juguetes"
  },
  {
    id: 4,
    name: "Collar Reflectante",
    price: 8.50,
    stock: 30,
    category: "Accesorios"
  },
  {
    id: 5,
    name: "Cama para Perros (Mediana)",
    price: 45.00,
    stock: 8,
    category: "Accesorios"
  },
  {
    id: 6,
    name: "Shampoo Antipulgas",
    price: 18.75,
    stock: 20,
    category: "Higiene"
  },
  {
    id: 7,
    name: "Cepillo para Gatos",
    price: 7.25,
    stock: 25,
    category: "Higiene"
  },
  {
    id: 8,
    name: "Comida Húmeda para Gatos (Lata)",
    price: 1.50,
    stock: 200,
    category: "Alimento"
  },
  {
    id: 9,
    name: "Hueso de Juguete",
    price: 4.00,
    stock: 50,
    category: "Juguetes"
  },
  {
    id: 10,
    name: "Kit de Primeros Auxilios para Mascotas",
    price: 35.00,
    stock: 5,
    category: "Otros"
  }
]

// Agregar al final de src/data/mockData.js
export const mockAppointments = [
  {
    id: 1,
    date: "2025-10-28",
    time: "10:00",
    type: "consulta",
    status: "pending",
    petId: 1,
    userId: 1,
    description: "Consulta de rutina",
    petName: "Firulais",
    userName: "Juan Perez",
    userPhone: "+591 12345678"
  },
  {
    id: 2,
    date: "2025-10-28",
    time: "11:00",
    type: "vacuna",
    status: "confirmed",
    petId: 2,
    userId: 1,
    description: "Vacuna antirrábica",
    petName: "Mishi",
    userName: "Juan Perez", 
    userPhone: "+591 12345678"
  },
  {
    id: 3,
    date: "2025-10-27",
    time: "09:00",
    type: "peluqueria",
    status: "pending",
    petId: 1,
    userId: 1,
    description: "Corte de pelo",
    petName: "Firulais",
    userName: "Juan Perez",
    userPhone: "+591 12345678"
  }
]