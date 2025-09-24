export type MunicipalDocument = {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  downloadUrl: string;
};

export const municipalDocuments: MunicipalDocument[] = [
  {
    id: 'doc-001',
    title: 'Licencia de Construcción',
    description: 'Guía y requisitos para la obtención de licencias de construcción para nuevos proyectos y remodelaciones.',
    category: 'Trámites',
    date: '2024-05-20',
    downloadUrl: '#',
  },
  {
    id: 'doc-002',
    title: 'Remodelación del Centro de Salud',
    description: 'Información sobre el proyecto de ampliación y modernización del centro de salud municipal, incluyendo plazos y servicios afectados.',
    category: 'Proyectos',
    date: '2024-06-10',
    downloadUrl: '#',
  },
  {
    id: 'doc-003',
    title: 'Festival del Santo Patrono',
    description: 'Programa de actividades, horarios y mapa de eventos para la feria patronal de San Ildefonso en Ipala.',
    category: 'Eventos',
    date: '2024-07-01',
    downloadUrl: '#',
  },
  {
    id: 'doc-004',
    title: 'Reglamento del Mercado Municipal',
    description: 'Normativa sobre el funcionamiento, horarios y asignación de puestos en el mercado de la localidad.',
    category: 'Reglamentos',
    date: '2024-04-15',
    downloadUrl: '#',
  },
];


export type Reservation = {
    date: Date;
    time: string;
    name: string;
    email: string;
};

export const existingReservations: Reservation[] = [
    {
        date: new Date(new Date().setDate(new Date().getDate() + 2)),
        time: "10:00",
        name: "Juan Pérez",
        email: "juan.perez@example.com"
    },
    {
        date: new Date(new Date().setDate(new Date().getDate() + 2)),
        time: "14:00",
        name: "Ana Gómez",
        email: "ana.gomez@example.com"
    },
    {
        date: new Date(new Date().setDate(new Date().getDate() + 5)),
        time: "09:00",
        name: "Carlos Ruiz",
        email: "carlos.ruiz@example.com"
    }
];

export const courtTimeSlots = [
    "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
];
