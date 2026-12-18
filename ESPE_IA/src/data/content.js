export const navItems = [
  { label: 'La Universidad', href: '#inicio', id: 'inicio' },
  { label: 'Oferta Académica', href: '#oferta', id: 'oferta' },
  { label: 'Investigación e Innovación', href: '#investigacion', id: 'investigacion' },
  { label: 'Vinculación', href: '#academico', id: 'academico' },
  { label: 'Vida Universitaria', href: '#alumni', id: 'alumni' },
  { label: 'Contactos', href: '#contactos', id: 'contactos' },
]

export const searchIndex = [
  { label: 'Carreras de grado', href: '#oferta', keywords: 'carrera grado tercer nivel ingenieria medicina' },
  { label: 'Programas de posgrado', href: '#oferta', keywords: 'posgrado maestria doctorado cuarto nivel' },
  { label: 'Investigación e innovación', href: '#investigacion', keywords: 'investigacion proyectos grupos laboratorio' },
  { label: 'Oferta académica y video institucional', href: '#academico', keywords: 'oferta video instalaciones campus' },
  { label: 'Historias Alumni ESPE', href: '#alumni', keywords: 'alumni egresados historias exito' },
  { label: 'Noticias', href: '#noticias', keywords: 'noticias actualidad novedades' },
  { label: 'Eventos y agenda', href: '#eventos', keywords: 'eventos agenda novena navidad misa' },
  { label: 'Certificaciones y acreditaciones', href: '#academico', keywords: 'certificaciones acreditaciones calidad' },
  { label: 'Contactos y sedes', href: '#contactos', keywords: 'contacto sedes sangolqui latacunga santo domingo' },
]

export const academicGroups = [
  {
    title: 'Grado',
    description: 'Formación de tercer nivel con estándares de excelencia.',
    links: [
      {
        label: 'Carreras de grado',
        description: 'Explora las 47 carreras disponibles.',
        href: 'https://www.espe.edu.ec/',
        icon: 'graduation',
      },
      {
        label: 'Formación dual',
        description: 'Aprende alternando estudio y empresa.',
        href: 'https://www.espe.edu.ec/',
        icon: 'layers',
      },
      {
        label: 'Portal de idiomas',
        description: 'Certifica tu dominio de idiomas.',
        href: 'https://www.espe.edu.ec/',
        icon: 'globe',
      },
    ],
  },
  {
    title: 'Posgrado y formación continua',
    description: 'Especialización e investigación de cuarto nivel.',
    links: [
      {
        label: 'Programas de posgrado',
        description: 'Maestrías y especializaciones.',
        href: 'https://www.espe.edu.ec/',
        icon: 'book',
      },
      {
        label: 'Doctorados',
        description: 'Investigación de alto impacto.',
        href: 'https://www.espe.edu.ec/',
        icon: 'microscope',
      },
      {
        label: 'Educación continua',
        description: 'Cursos y capacitación profesional.',
        href: 'https://www.espe.edu.ec/',
        icon: 'sparkles',
      },
    ],
  },
]

export const researchCards = [
  {
    imageKey: 'researchPortal',
    alt: 'Edificio e instalaciones de la ESPE',
    title: 'Portal de investigación',
    description: 'Impulsamos la investigación científica y el desarrollo tecnológico en áreas estratégicas para el país.',
    linkLabel: 'Ver portal de investigación',
  },
  {
    imageKey: 'researchGrupos',
    alt: 'Proyecto de robótica e investigación',
    title: 'Grupos de investigación',
    description: 'Grupos de excelencia en sistemas inteligentes, geodinámica interna y externa, y más.',
    linkLabel: 'Ver grupos de investigación',
  },
  {
    imageKey: 'researchProyectos',
    alt: 'Investigación en laboratorio',
    title: 'Proyectos de investigación',
    description: 'Proyectos activos en áreas de tecnología, ciencias de la vida y seguridad.',
    linkLabel: 'Ver proyectos por departamento',
  },
]

export const alumniCards = [
  {
    imageKey: 'alumniDiego',
    alt: 'Retrato de Diego Méndez',
    name: 'Diego Méndez',
    degree: 'PhD. en Tecnología con especialización en Ciberseguridad',
    quote:
      'Mi formación en la ESPE fue el motor para alcanzar metas globales en ciberseguridad. Hoy, como Científico Investigador Senior en Factory Mutual, aplico mi doctorado de Purdue para proteger infraestructuras críticas en entornos industriales complejos.',
  },
  {
    imageKey: 'alumniJessenia',
    alt: 'Retrato de Jessenia López',
    name: 'Jessenia López',
    degree: 'Ingeniera Petroquímica',
    quote:
      'Estudiar en una universidad de excelencia como la ESPE me permitió consolidar una base sólida para afrontar retos profesionales. Los sueños que se cumplen son la llave de nuestra libertad.',
  },
  {
    imageKey: 'alumniViviana',
    alt: 'Retrato de Viviana Cristina Párraga Villamar',
    name: 'Viviana Cristina Párraga Villamar',
    degree: 'Magíster en Gestión de Sistemas de Información',
    quote:
      'Mi paso por la ESPE consolidó mi visión sobre el valor estratégico de los datos. Hoy, como docente e investigadora, aplico Machine Learning para resolver problemas reales.',
  },
  {
    imageKey: 'alumniAlejandro',
    alt: 'Retrato de Alejandro Olmedo Velarde',
    name: 'Alejandro Olmedo Velarde',
    degree: 'Ing. en Biotecnología',
    quote:
      'La ESPE me dio bases sólidas para mi doctorado en la Universidad de Hawái y posdoctorado en Cornell. El trabajo en equipo es fundamental para acelerar la ciencia.',
  },
]

export const newsCards = [
  {
    imageKey: 'newsRepresentantes',
    alt: 'Representantes en encuentro institucional',
    title: 'Fortalecemos la cooperación académica, científica y tecnológica',
    date: '17 Dic 2026',
    iso: '2026-12-17',
  },
  {
    imageKey: 'newsDigital',
    alt: 'Evento de transformación digital',
    title: 'La transformación digital impulsa nuevas oportunidades para la educación en Ecuador',
    date: '17 Dic 2026',
    iso: '2026-12-17',
  },
  {
    imageKey: 'newsMedicina',
    alt: 'Actividad de formación práctica en medicina',
    title: 'La enseñanza de la medicina se fortalece con innovación y aprendizaje práctico',
    date: '17 Dic 2026',
    iso: '2026-12-17',
  },
]

export const programs = [
  {
    name: 'Ingeniería en Sistemas Informáticos',
    level: 'Tercer nivel',
    type: 'Grado',
    modality: 'Presencial',
    campus: 'Sangolquí',
    duration: '9 semestres',
  },
  {
    name: 'Ingeniería de Software',
    level: 'Tercer nivel',
    type: 'Grado',
    modality: 'Presencial',
    campus: 'Sangolquí',
    duration: '9 semestres',
  },
  {
    name: 'Ingeniería Mecatrónica',
    level: 'Tercer nivel',
    type: 'Grado',
    modality: 'Presencial',
    campus: 'Sangolquí',
    duration: '10 semestres',
  },
  {
    name: 'Ingeniería en Biotecnología',
    level: 'Tercer nivel',
    type: 'Grado',
    modality: 'Presencial',
    campus: 'Sangolquí',
    duration: '9 semestres',
  },
  {
    name: 'Medicina',
    level: 'Tercer nivel',
    type: 'Grado',
    modality: 'Presencial',
    campus: 'Sangolquí',
    duration: '10 semestres',
  },
  {
    name: 'Ingeniería Petroquímica',
    level: 'Tercer nivel',
    type: 'Grado',
    modality: 'Presencial',
    campus: 'Latacunga',
    duration: '9 semestres',
  },
  {
    name: 'Administración de Empresas',
    level: 'Tercer nivel',
    type: 'Grado',
    modality: 'En línea',
    campus: 'Santo Domingo',
    duration: '8 semestres',
  },
  {
    name: 'Maestría en Inteligencia Artificial',
    level: 'Cuarto nivel',
    type: 'Posgrado',
    modality: 'Híbrida',
    campus: 'Sangolquí',
    duration: '2 años',
  },
  {
    name: 'Maestría en Gestión de Sistemas de Información',
    level: 'Cuarto nivel',
    type: 'Posgrado',
    modality: 'En línea',
    campus: 'Sangolquí',
    duration: '2 años',
  },
  {
    name: 'Doctorado en Biotecnología',
    level: 'Cuarto nivel',
    type: 'Posgrado',
    modality: 'Presencial',
    campus: 'Sangolquí',
    duration: '4 años',
  },
]

export const programFilters = {
  level: ['Tercer nivel', 'Cuarto nivel'],
  type: ['Grado', 'Posgrado'],
  modality: ['Presencial', 'En línea', 'Híbrida'],
  campus: ['Sangolquí', 'Latacunga', 'Santo Domingo'],
}

export const quickPrograms = [
  { label: 'Grado presencial', filters: { type: 'Grado', modality: 'Presencial' } },
  { label: 'Posgrados', filters: { type: 'Posgrado' } },
  { label: 'En línea', filters: { modality: 'En línea' } },
  { label: 'Sede Latacunga', filters: { campus: 'Latacunga' } },
]

export const events = [
  {
    id: 1,
    dayNumber: '11',
    month: 'DIC',
    title: 'Novena Navideña',
    type: 'Encuentro',
    date: 'diciembre 11 – diciembre 22, 2026',
    time: '18:00 hrs.',
    place: 'Patera de la Universidad',
    campus: 'Sangolquí',
    description:
      'La Universidad de las Fuerzas Armadas ESPE invita a la comunidad universitaria a participar en la Novena Navideña, un espacio de encuentro, reflexión y tradición.',
  },
  {
    id: 2,
    dayNumber: '23',
    month: 'DIC',
    title: 'Misa Navideña',
    type: 'Encuentro',
    date: '23 de diciembre, 2026',
    time: '09:00 hrs.',
    place: 'Coliseo Gral. Miguel Iturralde',
    campus: 'Sangolquí',
    description:
      'Celebración litúrgica de toda la comunidad universitaria para compartir el espíritu navideño en el campus Matriz.',
  },
  {
    id: 3,
    dayNumber: '23',
    month: 'DIC',
    title: 'Pase del Niño',
    type: 'Encuentro',
    date: '23 de diciembre, 2026',
    time: '10:00 hrs.',
    place: 'Coliseo Gral. Miguel Iturralde',
    campus: 'Sangolquí',
    description:
      'Tradicional recorrido navideño organizado por estudiantes y docentes, con música, danza y participación comunitaria.',
  },
  {
    id: 4,
    dayNumber: '15',
    month: 'ENE',
    title: 'Foro de Innovación Académica',
    type: 'Académico',
    date: '15 de enero, 2027',
    time: '10:00 hrs.',
    place: 'Auditorio Principal',
    campus: 'Latacunga',
    description:
      'Encuentro de docentes, investigadores y estudiantes para compartir experiencias de innovación educativa y transformación digital.',
  },
  {
    id: 5,
    dayNumber: '20',
    month: 'ENE',
    title: 'Feria de Vinculación con la Sociedad',
    type: 'Académico',
    date: '20 de enero, 2027',
    time: '09:00 hrs.',
    place: 'Explanada Central',
    campus: 'Santo Domingo',
    description:
      'Muestra de proyectos comunitarios y de vinculación desarrollados por estudiantes de las distintas carreras de la ESPE.',
  },
  {
    id: 6,
    dayNumber: '28',
    month: 'ENE',
    title: 'Encuentro de Investigación Estudiantil',
    type: 'Académico',
    date: '28 de enero, 2027',
    time: '14:00 hrs.',
    place: 'Bloque de Laboratorios',
    campus: 'Sangolquí',
    description:
      'Presentación de los mejores trabajos de investigación estudiantil y espacios de intercambio con grupos de investigación.',
  },
]

export const certifications = {
  imageKey: 'certifications',
  alt: 'Logotipos de acreditaciones y certificaciones institucionales de la ESPE',
}

export const metrics = [
  { value: 47, suffix: '', label: 'Carreras de grado' },
  { value: 33, suffix: 'K+', label: 'Estudiantes activos' },
  { value: 100, suffix: '+', label: 'Años de trayectoria' },
  { text: 'Top 5', label: 'Investigación en Ecuador' },
]

export const footerGroups = [
  {
    title: 'Recursos',
    links: [
      { label: 'Mapa del Sitio', href: 'https://www.espe.edu.ec/' },
      { label: 'Núcleo de Apoyo Contable y Fiscal', href: 'https://www.espe.edu.ec/' },
    ],
  },
  {
    title: 'Sedes',
    links: [
      { label: 'Matriz Sangolquí', href: '#inicio' },
      { label: 'Latacunga', href: 'https://www.espe.edu.ec/' },
      { label: 'Santo Domingo', href: 'https://www.espe.edu.ec/' },
    ],
  },
  {
    title: 'Oferta académica',
    links: [
      { label: 'Grado', href: '#oferta' },
      { label: 'Posgrado', href: '#oferta' },
      { label: 'Formación dual', href: '#oferta' },
      { label: 'Educación continua', href: '#oferta' },
    ],
  },
  {
    title: 'Enlaces externos',
    links: [
      { label: 'ESPE Innovativa', href: 'https://www.espe.edu.ec/' },
      { label: 'Biblioteca', href: 'https://biblioteca.espe.edu.ec/' },
      { label: 'Mi ESPE', href: 'https://miespe.espe.edu.ec/' },
    ],
  },
]

export const socialLinks = [
  { name: 'Facebook', href: 'https://www.facebook.com/ESPE.U/' },
  { name: 'Instagram', href: 'https://www.instagram.com/espe.u/' },
  { name: 'X', href: 'https://x.com/ESPEU' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/school/universidad-de-las-fuerzas-armadas-espe/' },
  { name: 'YouTube', href: 'https://www.youtube.com/user/ESPEchannel' },
]
