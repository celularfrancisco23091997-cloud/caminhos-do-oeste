import { AttractionCategory, LocaleCode } from '../types/tourism';

export interface Dictionary {
  appTitle: string;
  appSubtitle: string;
  navHome: string;
  navMunicipalities: string;
  navMap: string;
  navItinerary: string;
  navGallery: string;
  navAdmin: string;
  searchPlaceholder: string;
  filterAll: string;
  municipalitiesCountLabel: string;
  viewDetails: string;
  backToList: string;
  overviewTitle: string;
  historyTitle: string;
  cultureTitle: string;
  gastronomyTitle: string;
  accessTitle: string;
  contactTitle: string;
  attractionsTitle: string;
  eventsTitle: string;
  galleryTitle: string;
  addToItinerary: string;
  addedToItinerary: string;
  offlineBanner: string;
  dataIntegrityNotice: string;
  categories: Record<AttractionCategory, string>;
}

const dictionaries: Record<LocaleCode, Dictionary> = {
  pt_BR: {
    appTitle: 'Caminhos do Oeste',
    appSubtitle: 'Descubra, explore e viva nossas histórias — Região Oeste de Mato Grosso',
    navHome: 'Início',
    navMunicipalities: 'Municípios (21)',
    navMap: 'Mapa Interativo',
    navItinerary: 'Meu Roteiro',
    navGallery: 'Galeria Verificada',
    navAdmin: 'Gestão & Dados',
    searchPlaceholder: 'Buscar município, atrativo ou palavra-chave...',
    filterAll: 'Todas as categorias',
    municipalitiesCountLabel: 'municípios exibidos',
    viewDetails: 'Explorar município',
    backToList: 'Voltar para os municípios',
    overviewTitle: 'Visão Geral',
    historyTitle: 'História e Memória',
    cultureTitle: 'Cultura e Tradições',
    gastronomyTitle: 'Gastronomia Regional',
    accessTitle: 'Como Chegar e Acessos',
    contactTitle: 'Contato Oficial de Turismo',
    attractionsTitle: 'Atrativos Turísticos e Culturais',
    eventsTitle: 'Calendário Cultural e Eventos',
    galleryTitle: 'Acervo Fotográfico Verificado',
    addToItinerary: 'Adicionar ao roteiro',
    addedToItinerary: 'No roteiro',
    offlineBanner: 'Modo offline ativo: exibindo dados salvos neste dispositivo.',
    dataIntegrityNotice:
      'Compromisso editorial: exibimos apenas dados verificados e fotografias com licença ou autorização documental confirmada.',
    categories: {
      natureza_ecoturismo: 'Natureza e Ecoturismo',
      historia_patrimonio: 'História e Patrimônio',
      cultura_gastronomia: 'Cultura e Gastronomia',
      lazer_esportes: 'Lazer e Esportes',
      hospedagem_servicos: 'Hospedagem e Serviços',
    },
  },
  en_US: {
    appTitle: 'Caminhos do Oeste',
    appSubtitle: 'Discover, explore, and live our stories — Western Mato Grosso Region',
    navHome: 'Home',
    navMunicipalities: 'Municipalities (21)',
    navMap: 'Interactive Map',
    navItinerary: 'My Itinerary',
    navGallery: 'Verified Gallery',
    navAdmin: 'Data & Admin',
    searchPlaceholder: 'Search municipality, attraction, or keyword...',
    filterAll: 'All categories',
    municipalitiesCountLabel: 'municipalities shown',
    viewDetails: 'Explore municipality',
    backToList: 'Back to municipalities',
    overviewTitle: 'Overview',
    historyTitle: 'History & Heritage',
    cultureTitle: 'Culture & Traditions',
    gastronomyTitle: 'Regional Gastronomy',
    accessTitle: 'Getting There & Access',
    contactTitle: 'Official Tourism Contact',
    attractionsTitle: 'Tourist & Cultural Attractions',
    eventsTitle: 'Cultural Calendar & Events',
    galleryTitle: 'Verified Photo Archive',
    addToItinerary: 'Add to itinerary',
    addedToItinerary: 'In itinerary',
    offlineBanner: 'Offline mode active: showing cached data on this device.',
    dataIntegrityNotice:
      'Editorial commitment: only verified facts and photographs with confirmed licenses or official authorization are displayed.',
    categories: {
      natureza_ecoturismo: 'Nature & Ecotourism',
      historia_patrimonio: 'History & Heritage',
      cultura_gastronomia: 'Culture & Gastronomy',
      lazer_esportes: 'Leisure & Sports',
      hospedagem_servicos: 'Lodging & Services',
    },
  },
  es_ES: {
    appTitle: 'Caminhos do Oeste',
    appSubtitle: 'Descubre, explora y vive nuestras historias — Región Oeste de Mato Grosso',
    navHome: 'Inicio',
    navMunicipalities: 'Municipios (21)',
    navMap: 'Mapa Interactivo',
    navItinerary: 'Mi Itinerario',
    navGallery: 'Galería Verificada',
    navAdmin: 'Gestión y Datos',
    searchPlaceholder: 'Buscar municipio, atractivo o palabra clave...',
    filterAll: 'Todas las categorías',
    municipalitiesCountLabel: 'municipios mostrados',
    viewDetails: 'Explorar municipio',
    backToList: 'Volver a los municipios',
    overviewTitle: 'Visión General',
    historyTitle: 'Historia y Patrimonio',
    cultureTitle: 'Cultura y Tradiciones',
    gastronomyTitle: 'Gastronomía Regional',
    accessTitle: 'Cómo Llegar y Accesos',
    contactTitle: 'Contacto Oficial de Turismo',
    attractionsTitle: 'Atractivos Turísticos y Culturales',
    eventsTitle: 'Calendario Cultural y Eventos',
    galleryTitle: 'Archivo Fotográfico Verificado',
    addToItinerary: 'Añadir al itinerario',
    addedToItinerary: 'En el itinerario',
    offlineBanner: 'Modo sin conexión activo: mostrando datos guardados en este dispositivo.',
    dataIntegrityNotice:
      'Compromiso editorial: solo se muestran datos verificados y fotografías con licencia o autorización confirmada.',
    categories: {
      natureza_ecoturismo: 'Naturaleza y Ecoturismo',
      historia_patrimonio: 'Historia y Patrimonio',
      cultura_gastronomia: 'Cultura y Gastronomía',
      lazer_esportes: 'Ocio y Deportes',
      hospedagem_servicos: 'Alojamiento y Servicios',
    },
  },
};

export function getDictionary(locale: LocaleCode): Dictionary {
  return dictionaries[locale] || dictionaries.pt_BR;
}
