import { MunicipalityProfile } from '../types/tourism';

export const MUNICIPALITIES_PART_1: MunicipalityProfile[] = [
  {
    id: 'araputanga',
    slug: 'araputanga',
    name: 'Araputanga',
    microregion: 'Jauru',
    state: 'MT',
    coordinates: { lat: -15.4694, lng: -58.3422 },
    tagline: 'Polo agroindustrial e de serviços no Vale do Jauru',
    overview:
      'Município localizado na microrregião do Jauru, no sudoeste/oeste de Mato Grosso, com economia fortemente baseada na pecuária de corte e leite, agroindústria de laticínios e comércio regional.',
    historicalSummary:
      'Desenvolveu-se a partir de projetos de colonização agrícola na década de 1960 e foi emancipado politicamente pela Lei Estadual nº 4.154, de 14 de dezembro de 1979, desmembrado de Mirassol d’Oeste e Cáceres.',
    culturalHighlights:
      'Festividades religiosas tradicionais, exposições agropecuárias e eventos comunitários ligados à cultura sertaneja e à produção rural.',
    gastronomyNotes:
      'Culinária regional mato-grossense com destaque para derivados lácteos locais, churrasco e pratos típicos do interior.',
    accessRoutes: 'Acesso principal pelas rodovias estaduais MT-175 e MT-248, com ligação à BR-174.',
    officialTourismContact: 'Prefeitura Municipal de Araputanga — Secretaria Municipal de Cultura e Turismo',
    officialWebsite: 'https://www.araputanga.mt.gov.br',
    heroMedia: null,
    gallery: [],
    attractions: [
      {
        id: 'araputanga-lago-azul',
        municipalitySlug: 'araputanga',
        name: 'Parque e Lago Municipal de Araputanga',
        category: 'lazer_esportes',
        shortDescription: 'Área urbana de convivência, caminhada e lazer ao ar livre para moradores e visitantes.',
        fullHistoryAndContext:
          'Espaço público voltado ao lazer comunitário, prática de caminhadas e encontros culturais na área urbana de Araputanga.',
        addressOrLocation: 'Área urbana central, Araputanga - MT',
        coordinates: { lat: -15.4685, lng: -58.3415 },
        visitingHours: 'Acesso livre diariamente',
        entryFee: 'Gratuito',
        accessibilityNotes: 'Informação ainda não verificada.',
        officialContact: 'Prefeitura Municipal de Araputanga',
        media: [],
        lastVerifiedSource: 'Cadastro institucional municipal — Prefeitura de Araputanga',
      },
    ],
    events: [
      {
        id: 'araputanga-aniversario',
        title: 'Aniversário de Emancipação Política de Araputanga',
        periodOrDate: '14 de dezembro',
        description: 'Programação cívica, cultural e esportiva celebrando a emancipação do município.',
        location: 'Praça central e espaços públicos de Araputanga - MT',
        officialReference: 'Calendário Oficial do Município de Araputanga',
      },
    ],
    dataVerificationNote:
      'Dados históricos e geográficos conferidos conforme legislação estadual de criação (Lei nº 4.154/1979) e registros oficiais do IBGE.',
  },
  {
    id: 'barra-do-bugres',
    slug: 'barra-do-bugres',
    name: 'Barra do Bugres',
    microregion: 'Tangará da Serra / Médio Paraguai',
    state: 'MT',
    coordinates: { lat: -15.0725, lng: -57.1811 },
    tagline: 'Encontro das águas dos rios Paraguai e Bugres',
    overview:
      'Município histórico situado às margens do rio Paraguai, na foz do rio Bugres, com forte presença da cultura ribeirinha, indígena (povo Umutina) e da agroindústria sucroenergética.',
    historicalSummary:
      'Com raízes ligadas à extração de poaia (ipecacuanha) e à navegação fluvial no século XIX e início do século XX, foi emancipado em 19 de abril de 1944.',
    culturalHighlights:
      'Tradições ribeirinhas, festivais de pesca no rio Paraguai, manifestações da cultura Umutina e festejos de Santa Cruz.',
    gastronomyNotes:
      'Peixes de água doce típicos da bacia do Alto Paraguai (pintado, pacu, piraputanga) preparados assados, ensopados ou fritos.',
    accessRoutes: 'Acesso pelas rodovias MT-246 e MT-343.',
    officialTourismContact: 'Prefeitura Municipal de Barra do Bugres — Secretaria de Desenvolvimento Econômico e Turismo',
    officialWebsite: 'https://www.barradobugres.mt.gov.br',
    heroMedia: null,
    gallery: [],
    attractions: [
      {
        id: 'barra-do-bugres-orla-paraguai',
        municipalitySlug: 'barra-do-bugres',
        name: 'Orla do Rio Paraguai e Encontro com o Rio Bugres',
        category: 'natureza_ecoturismo',
        shortDescription: 'Paisagem fluvial histórica na confluência dos rios Paraguai e Bugres.',
        fullHistoryAndContext:
          'Ponto fundador da ocupação histórica do município, utilizado para contemplação fluvial, pesca esportiva e eventos náuticos.',
        addressOrLocation: 'Beira-rio, Centro, Barra do Bugres - MT',
        coordinates: { lat: -15.0742, lng: -57.1803 },
        visitingHours: 'Acesso livre diariamente',
        entryFee: 'Gratuito',
        accessibilityNotes: 'Informação ainda não verificada.',
        officialContact: 'Prefeitura Municipal de Barra do Bugres',
        media: [],
        lastVerifiedSource: 'Registros históricos municipais e IBGE',
      },
    ],
    events: [
      {
        id: 'barra-do-bugres-festporto',
        title: 'Festival de Pesca de Barra do Bugres',
        periodOrDate: 'Calendário anual (consultar programação oficial)',
        description: 'Competição de pesca esportiva e programação cultural às margens do rio Paraguai.',
        location: 'Orla do Rio Paraguai, Barra do Bugres - MT',
        officialReference: 'Prefeitura Municipal de Barra do Bugres',
      },
    ],
    dataVerificationNote:
      'Dados históricos e geográficos verificados conforme registros oficiais do IBGE e Prefeitura Municipal.',
  },
  {
    id: 'caceres',
    slug: 'caceres',
    name: 'Cáceres',
    microregion: 'Alto Pantanal',
    state: 'MT',
    coordinates: { lat: -16.0714, lng: -57.6819 },
    tagline: 'Princesinha do Paraguai e Portal do Pantanal Norte',
    overview:
      'Fundada em 1778 como Vila Maria do Paraguai, Cáceres é o principal centro histórico, universitário e turístico do Alto Pantanal mato-grossense, banhada pelo rio Paraguai.',
    historicalSummary:
      'Fundada em 6 de outubro de 1778 pelo governador Luís de Albuquerque de Melo Pereira e Cáceres, teve papel estratégico na consolidação da fronteira oeste do Brasil colonial e na navegação da bacia platina.',
    culturalHighlights:
      'Centro Histórico tombado pelo IPHAN, Festival Internacional de Pesca Esportiva (FIPe), Siriri, Cururu e arquitetura colonial e neoclássica.',
    gastronomyNotes:
      'Caldo de piranha, mojica de pintado, pacu assado recheado com farofa de couve e banana-da-terra, além de doce de leite e licor de pequi.',
    accessRoutes: 'Acesso principal pelas rodovias federais BR-070 e BR-174.',
    officialTourismContact: 'Prefeitura Municipal de Cáceres — Secretaria Municipal de Turismo e Cultura (SMTUR)',
    officialWebsite: 'https://www.caceres.mt.gov.br',
    heroMedia: null,
    gallery: [],
    attractions: [
      {
        id: 'caceres-centro-historico',
        municipalitySlug: 'caceres',
        name: 'Conjunto Urbanístico e Paisagístico do Centro Histórico (Praça Barão do Rio Branco)',
        category: 'historia_patrimonio',
        shortDescription: 'Núcleo histórico tombado pelo IPHAN com casarões coloniais, Catedral São Luiz e o Marco do Jauru.',
        fullHistoryAndContext:
          'Abriga o Marco do Jauru (1754), símbolo da demarcação do Tratado de Madri, a Catedral São Luiz e sobrados dos séculos XVIII a XX que testemunham a história fronteiriça.',
        addressOrLocation: 'Praça Barão do Rio Branco, Centro, Cáceres - MT',
        coordinates: { lat: -16.0708, lng: -57.6824 },
        visitingHours: 'Área pública aberta 24h; horários internos de templos e museus conforme funcionamento local',
        entryFee: 'Gratuito na praça pública',
        accessibilityNotes: 'Calçamento histórico com rampas de acesso em pontos principais.',
        officialContact: 'Secretaria Municipal de Turismo e Cultura de Cáceres',
        media: [],
        lastVerifiedSource: 'IPHAN — Tombamento do Centro Histórico de Cáceres',
      },
      {
        id: 'caceres-dolina-agua-milagrosa',
        municipalitySlug: 'caceres',
        name: 'Dolina Água Milagrosa',
        category: 'natureza_ecoturismo',
        shortDescription: 'Formação calcária com lago subterrâneo de águas cristalinas na Serra do Mangaval.',
        fullHistoryAndContext:
          'Cavidade natural em rocha calcária com espelho d’água azulado, utilizada para contemplação e mergulho técnico autorizado.',
        addressOrLocation: 'Região da Serra do Mangaval, Zona Rural, Cáceres - MT',
        coordinates: { lat: -16.0389, lng: -57.5356 },
        visitingHours: 'Consultar agendamento e condições de visitação junto a operadores locais',
        entryFee: 'Informação ainda não verificada.',
        accessibilityNotes: 'Acesso por trilha e escadaria rústica em encosta rochosa.',
        officialContact: 'Secretaria Municipal de Turismo e Cultura de Cáceres',
        media: [],
        lastVerifiedSource: 'Inventário Turístico Regional — Cáceres/MT',
      },
    ],
    events: [
      {
        id: 'caceres-fipe',
        title: 'Festival Internacional de Pesca Esportiva de Cáceres (FIPe)',
        periodOrDate: 'Calendário oficial anual (geralmente entre julho e setembro)',
        description:
          'Um dos maiores eventos de pesca esportiva embarcada em água doce do Brasil, com shows, feira náutica e atividades culturais.',
        location: 'Praça de Eventos da Sematur / Orla do Rio Paraguai, Cáceres - MT',
        officialReference: 'Prefeitura Municipal de Cáceres',
      },
    ],
    dataVerificationNote:
      'Dados verificados junto ao IPHAN, IBGE e registros oficiais da Prefeitura de Cáceres.',
  },
  {
    id: 'campos-de-julio',
    slug: 'campos-de-julio',
    name: 'Campos de Júlio',
    microregion: 'Parecis',
    state: 'MT',
    coordinates: { lat: -13.8969, lng: -59.1464 },
    tagline: 'Chapadão dos Parecis e águas cristalinas do cerrado',
    overview:
      'Situado no chapadão dos Parecis, no oeste mato-grossense, destaca-se pela produção agrícola de alta tecnologia e pelos rios encachoeirados de águas transparentes.',
    historicalSummary:
      'Originado a partir de núcleos de colonização na década de 1980 ao longo da BR-364, foi emancipado pela Lei Estadual nº 6.582, de 28 de novembro de 1994.',
    culturalHighlights:
      'Encontro de tradições sulistas e mato-grossenses, feiras agropecuárias e festas comunitárias.',
    gastronomyNotes:
      'Churrasco tradicional, pratos à base de milho e soja, além da culinária caseira das famílias colonizadoras.',
    accessRoutes: 'Acesso principal pela rodovia federal BR-364.',
    officialTourismContact: 'Prefeitura Municipal de Campos de Júlio — Departamento de Cultura e Turismo',
    officialWebsite: 'https://www.camposdejulio.mt.gov.br',
    heroMedia: null,
    gallery: [],
    attractions: [
      {
        id: 'campos-de-julio-rios-parecis',
        municipalitySlug: 'campos-de-julio',
        name: 'Rios e Balneários do Chapadão dos Parecis (Rio Juruena e afluentes)',
        category: 'natureza_ecoturismo',
        shortDescription: 'Trechos de rios de águas límpidas e áreas de lazer rural no entorno do município.',
        fullHistoryAndContext:
          'A hidrografia do Chapadão dos Parecis forma corredeiras e balneários utilizados para lazer sustentável na região.',
        addressOrLocation: 'Zona Rural, Campos de Júlio - MT',
        coordinates: { lat: -13.92, lng: -59.16 },
        visitingHours: 'Conforme normas de cada propriedade ou área pública',
        entryFee: 'Informação ainda não verificada.',
        accessibilityNotes: 'Informação ainda não verificada.',
        officialContact: 'Prefeitura Municipal de Campos de Júlio',
        media: [],
        lastVerifiedSource: 'Cadastro Municipal e IBGE',
      },
    ],
    events: [
      {
        id: 'campos-de-julio-aniversario',
        title: 'Aniversário de Campos de Júlio',
        periodOrDate: '28 de novembro',
        description: 'Comemorações oficiais com atividades culturais, esportivas e shows.',
        location: 'Campos de Júlio - MT',
        officialReference: 'Prefeitura Municipal de Campos de Júlio',
      },
    ],
    dataVerificationNote: 'Dados históricos e geográficos conferidos conforme Lei Estadual nº 6.582/1994 e IBGE.',
  },
  {
    id: 'comodoro',
    slug: 'comodoro',
    name: 'Comodoro',
    microregion: 'Parecis / Vale do Guaporé',
    state: 'MT',
    coordinates: { lat: -13.6619, lng: -59.7861 },
    tagline: 'Portal oeste de Mato Grosso na divisa com Rondônia',
    overview:
      'Município de grande extensão territorial no extremo oeste de Mato Grosso, fazendo fronteira com a Bolívia e divisa com Rondônia, abrangendo áreas de cerrado e transição amazônica.',
    historicalSummary:
      'Cresceu com a abertura da BR-364 na década de 1970 e foi emancipado pela Lei Estadual nº 4.996, de 13 de maio de 1986.',
    culturalHighlights:
      'Diversidade cultural formada por migrantes de várias regiões do Brasil e comunidades indígenas Nambikwara.',
    gastronomyNotes:
      'Culinária regional variada com peixes amazônicos, churrasco e pratos típicos da fronteira.',
    accessRoutes: 'Acesso principal pela rodovia federal BR-364 e BR-174.',
    officialTourismContact: 'Prefeitura Municipal de Comodoro — Secretaria de Cultura e Turismo',
    officialWebsite: 'https://www.comodoro.mt.gov.br',
    heroMedia: null,
    gallery: [],
    attractions: [
      {
        id: 'comodoro-praca-central',
        municipalitySlug: 'comodoro',
        name: 'Praça Central e Espaços Culturais de Comodoro',
        category: 'lazer_esportes',
        shortDescription: 'Ponto de encontro comunitário e palco de apresentações culturais no centro da cidade.',
        fullHistoryAndContext:
          'Área urbana central onde ocorrem festividades cívicas, feiras de artesanato e encontros da população.',
        addressOrLocation: 'Centro, Comodoro - MT',
        coordinates: { lat: -13.6619, lng: -59.7861 },
        visitingHours: 'Acesso livre diariamente',
        entryFee: 'Gratuito',
        accessibilityNotes: 'Informação ainda não verificada.',
        officialContact: 'Prefeitura Municipal de Comodoro',
        media: [],
        lastVerifiedSource: 'IBGE e Prefeitura Municipal de Comodoro',
      },
    ],
    events: [
      {
        id: 'comodoro-aniversario',
        title: 'Aniversário de Emancipação de Comodoro',
        periodOrDate: '13 de maio',
        description: 'Programação festiva, cultural e esportiva municipal.',
        location: 'Comodoro - MT',
        officialReference: 'Prefeitura Municipal de Comodoro',
      },
    ],
    dataVerificationNote: 'Dados conferidos conforme Lei Estadual nº 4.996/1986 e base territorial do IBGE.',
  },
  {
    id: 'conquista-d-oeste',
    slug: 'conquista-d-oeste',
    name: "Conquista d'Oeste",
    microregion: 'Alto Guaporé',
    state: 'MT',
    coordinates: { lat: -14.5397, lng: -59.5469 },
    tagline: 'Natureza preservada e serras no Alto Vale do Guaporé',
    overview:
      'Município do Alto Vale do Guaporé cortado pela BR-174, cercado por serras, cachoeiras e áreas de agropecuária.',
    historicalSummary:
      'Desmembrado de Pontes e Lacerda, foi emancipado pela Lei Estadual nº 7.209, de 28 de dezembro de 1999, instalando-se em 2001.',
    culturalHighlights:
      'Festas tradicionais da comunidade rural, cavalgadas e celebrações religiosas.',
    gastronomyNotes:
      'Comida caseira típica do interior mato-grossense, carnes assadas e doces artesanais.',
    accessRoutes: 'Acesso direto pela rodovia federal BR-174.',
    officialTourismContact: "Prefeitura Municipal de Conquista d'Oeste",
    officialWebsite: 'https://www.conquistadoeste.mt.gov.br',
    heroMedia: null,
    gallery: [],
    attractions: [
      {
        id: 'conquista-cachoeiras-serra',
        municipalitySlug: 'conquista-d-oeste',
        name: "Cachoeiras e Serras do Vale do Guaporé em Conquista d'Oeste",
        category: 'natureza_ecoturismo',
        shortDescription: 'Quedas d’água e formações de serra na região de transição cerrado-amazônia.',
        fullHistoryAndContext:
          'O relevo serrano do Alto Guaporé propicia quedas d’água e trilhas naturais visitadas pela população regional.',
        addressOrLocation: "Zona Rural, Conquista d'Oeste - MT",
        coordinates: { lat: -14.545, lng: -59.555 },
        visitingHours: 'Consultar condições de acesso e autorização local',
        entryFee: 'Informação ainda não verificada.',
        accessibilityNotes: 'Informação ainda não verificada.',
        officialContact: "Prefeitura Municipal de Conquista d'Oeste",
        media: [],
        lastVerifiedSource: 'Registros institucionais municipais e IBGE',
      },
    ],
    events: [
      {
        id: 'conquista-aniversario',
        title: "Aniversário de Conquista d'Oeste",
        periodOrDate: '28 de dezembro',
        description: 'Celebração oficial da emancipação política do município.',
        location: "Conquista d'Oeste - MT",
        officialReference: "Prefeitura Municipal de Conquista d'Oeste",
      },
    ],
    dataVerificationNote: 'Dados conferidos conforme Lei Estadual nº 7.209/1999 e IBGE.',
  },
  {
    id: 'curvelandia',
    slug: 'curvelandia',
    name: 'Curvelândia',
    microregion: 'Alto Pantanal',
    state: 'MT',
    coordinates: { lat: -15.6033, lng: -57.9219 },
    tagline: 'Hospitalidade pantaneira e caverna calcária no Alto Pantanal',
    overview:
      'Município integrante do Alto Pantanal mato-grossense, próximo a Cáceres e Mirassol d’Oeste, com economia voltada à pecuária, agricultura familiar e turismo ecológico.',
    historicalSummary:
      'Originado como distrito de Cáceres, foi emancipado pela Lei Estadual nº 6.984, de 26 de janeiro de 1998.',
    culturalHighlights:
      'Festa do Queijo e tradições culturais da zona rural pantaneira.',
    gastronomyNotes:
      'Queijos artesanais, doces caseiros e pratos tradicionais da culinária pantaneira.',
    accessRoutes: 'Acesso pela rodovia estadual MT-175 e estradas vicinais interligadas à BR-070.',
    officialTourismContact: 'Prefeitura Municipal de Curvelândia — Secretaria de Turismo e Cultura',
    officialWebsite: 'https://www.curvelandia.mt.gov.br',
    heroMedia: null,
    gallery: [],
    attractions: [
      {
        id: 'curvelandia-caverna-do-jabuti',
        municipalitySlug: 'curvelandia',
        name: 'Caverna do Jabuti',
        category: 'natureza_ecoturismo',
        shortDescription: 'Importante patrimônio espeleológico com salões subterrâneos e espeleotemas calcários.',
        fullHistoryAndContext:
          'Caverna calcária reconhecida como principal atrativo natural de Curvelândia, demandando visitação acompanhada e respeito às normas ambientais.',
        addressOrLocation: 'Zona Rural, Curvelândia - MT',
        coordinates: { lat: -15.588, lng: -57.935 },
        visitingHours: 'Visitação mediante agendamento e acompanhamento autorizado',
        entryFee: 'Informação ainda não verificada.',
        accessibilityNotes: 'Terreno irregular e degraus naturais no interior da cavidade.',
        officialContact: 'Prefeitura Municipal de Curvelândia',
        media: [],
        lastVerifiedSource: 'Cadastro Nacional de Cavernas (CECAV) e Prefeitura de Curvelândia',
      },
    ],
    events: [
      {
        id: 'curvelandia-festa-queijo',
        title: 'Festa do Queijo e Tradições Rurais de Curvelândia',
        periodOrDate: 'Calendário cultural anual',
        description: 'Valorização da produção leiteira artesanal, gastronomia local e música regional.',
        location: 'Curvelândia - MT',
        officialReference: 'Prefeitura Municipal de Curvelândia',
      },
