export type MunicipalDocument = {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  content: string;
  downloadUrl: string;
};

export const municipalDocuments: MunicipalDocument[] = [
  {
    id: 'doc-001',
    title: 'Reglamento de Construcción 2024',
    description: 'Normativa actualizada para nuevas construcciones y remodelaciones en el municipio.',
    category: 'Reglamentos',
    date: '2024-03-15',
    content: 'El presente reglamento establece las bases para el diseño, construcción y supervisión de obras en el territorio municipal. Incluye disposiciones sobre seguridad estructural, uso de materiales, y accesibilidad universal. El capítulo I define los términos clave. El capítulo II detalla los requisitos para la obtención de licencias. El capítulo III especifica las sanciones por incumplimiento. Este documento busca garantizar la seguridad de los habitantes y el desarrollo urbano ordenado.',
    downloadUrl: '#',
  },
  {
    id: 'doc-002',
    title: 'Acuerdo Municipal sobre Uso de Espacios Públicos',
    description: 'Acuerdo que regula la utilización de parques, plazas y otras áreas comunes.',
    category: 'Acuerdos',
    date: '2024-02-20',
    content: 'Este acuerdo tiene por objeto regular el uso de los espacios públicos para eventos, actividades comerciales y recreativas. Se establecen horarios, requisitos de limpieza y normativas de ruido. Se requiere un permiso municipal para cualquier evento que congregue a más de 50 personas. Los vendedores ambulantes deben contar con una licencia específica y operar en las zonas designadas. El incumplimiento resultará en multas y la posible revocación de permisos.',
    downloadUrl: '#',
  },
  {
    id: 'doc-003',
    title: 'Presupuesto Anual 2024',
    description: 'Detalle de ingresos y egresos del municipio para el año fiscal 2024.',
    category: 'Presupuestos',
    date: '2024-01-10',
    content: 'El presupuesto para el año 2024 asciende a un total de 50 millones de unidades monetarias. El 40% se destinará a obras de infraestructura, el 30% a servicios sociales (salud y educación), el 20% a gastos administrativos y el 10% a cultura y deporte. Las principales fuentes de ingreso son los impuestos locales (60%), transferencias del gobierno central (30%) y otros ingresos (10%). Se priorizará la inversión en saneamiento de agua y pavimentación de calles.',
    downloadUrl: '#',
  },
  {
    id: 'form-001',
    title: 'Formulario de Solicitud de Licencia de Funcionamiento',
    description: 'Formulario necesario para solicitar la licencia de operación para un nuevo negocio.',
    category: 'Formularios',
    date: '2023-11-05',
    content: 'Este es el formulario oficial para solicitar una licencia de funcionamiento. Debe ser completado en su totalidad y presentado en la ventanilla única municipal junto con la documentación requerida: copia de identificación del representante legal, acta de constitución de la sociedad (si aplica), y comprobante de domicilio del establecimiento. El proceso de revisión y aprobación puede tomar hasta 15 días hábiles.',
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
    "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"
];
