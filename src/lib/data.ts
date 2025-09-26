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

const twoDaysFromNow = new Date();
twoDaysFromNow.setDate(twoDaysFromNow.getDate() + 2);
twoDaysFromNow.setHours(0,0,0,0);

const fiveDaysFromNow = new Date();
fiveDaysFromNow.setDate(fiveDaysFromNow.getDate() + 5);
fiveDaysFromNow.setHours(0,0,0,0);


export const existingReservations: Reservation[] = [
    {
        date: twoDaysFromNow,
        time: "10:00 AM",
        name: "Juan Pérez",
        email: "juan.perez@example.com"
    },
    {
        date: twoDaysFromNow,
        time: "2:00 PM",
        name: "Ana Gómez",
        email: "ana.gomez@example.com"
    },
    {
        date: fiveDaysFromNow,
        time: "9:00 AM",
        name: "Carlos Ruiz",
        email: "carlos.ruiz@example.com"
    }
];

export const courtTimeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"
];

export type WaterBill = {
  meterNumber: string;
  name: string;
  amount: number;
  status: 'pendiente' | 'pagada';
  month: string;
};

export const waterBills: WaterBill[] = [
  {
    meterNumber: '05-2024-12345',
    name: 'Ángel David',
    amount: 150.75,
    status: 'pendiente',
    month: 'Junio 2024'
  },
  {
    meterNumber: '05-2024-67890',
    name: 'Emma Natareno',
    amount: 75.50,
    status: 'pendiente',
    month: 'Junio 2024'
  },
  {
    meterNumber: '04-2023-11111',
    name: 'Administrador del Sistema',
    amount: 210.00,
    status: 'pagada',
    month: 'Mayo 2024'
  },
   {
    meterNumber: '06-2024-22222',
    name: 'Juan Pérez',
    amount: 95.20,
    status: 'pendiente',
    month: 'Junio 2024'
  }
];


export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'empleado' | 'usuario';
  status: 'activo' | 'inactivo';
};

export const allUsers: User[] = [
  { id: 'user-001', name: 'Administrador', email: 'admin@muni.gt', role: 'admin', status: 'activo' },
  { id: 'user-002', name: 'Ángel David', email: 'angel.david@example.com', role: 'usuario', status: 'activo' },
  { id: 'user-003', name: 'Emma Natareno', email: 'emma.natareno@muni.gt', role: 'empleado', status: 'activo' },
  { id: 'user-004', name: 'Empleado de Prueba', email: 'empleado@muni.gt', role: 'empleado', status: 'activo'},
  { id: 'user-005', name: 'Juan Pérez', email: 'juan.perez@example.com', role: 'usuario', status: 'inactivo' },
  { id: 'user-006', name: 'Carlos Ruiz', email: 'carlos.ruiz@example.com', role: 'usuario', status: 'activo' },
];
