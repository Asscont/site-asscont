/* Inglês. Só precisa conter as chaves já traduzidas — o que faltar aqui
   aparece em português. Chave com string vazia também cai para o português,
   então dá para deixar o campo criado e preencher depois.

   REVISAR COM A ASSCONT: 'publicacoes' (Publications x Insights) e o nome
   comercial das páginas institucionais. */

import type { Textos, Traducao } from './pt';

const en: Traducao<Textos> = {
  meta: {
    sufixo: ' | ASSCONT',
    inicioTitulo: 'ASSCONT — Accounting, Audit and Consulting',
    inicioDescricao:
      'For nearly 50 years, integrated accounting, audit, tax and consulting solutions for Brazilian and multinational companies. IECnet member.',
    servicosTitulo: 'Services',
    servicosDescricao:
      'Accounting outsourcing, tax management, payroll and financial BPO, audit, corporate services, forensic accounting and tax consulting.',
    quemSomosTitulo: 'About Us',
    quemSomosDescricao:
      'Since 1977, serving more than 600 clients across 6 countries. ISO 9001 certified, with international reach through IECnet.',
    publicacoesTitulo: 'Publications',
    publicacoesDescricao:
      'Analysis and updates on Brazilian accounting, tax and labour legislation for safer business decisions.',
    contatoTitulo: 'Contact',
    contatoDescricao:
      'Get in touch with ASSCONT. Offices in Barueri and São Paulo, Monday to Friday, 8:30 am to 5:30 pm.',
    trabalheConoscoTitulo: 'Careers',
    trabalheConoscoDescricao:
      'Open roles in accounting, tax, payroll and technology. On-site in São Paulo, with benefits and a career path.',
    termosTitulo: 'Terms of Use',
    termosDescricao: 'Terms of use for the ASSCONT corporate website.',
    privacidadeTitulo: 'Privacy Policy',
    privacidadeDescricao:
      'How ASSCONT handles the personal data collected on this website, under Brazilian data protection law.',
  },
  header: {
    logoAlt: 'Asscont — home page',
    navegacao: 'Main navigation',
    abrirMenu: 'Open menu',
    fecharMenu: 'Close menu',
    inicio: 'Home',
    servicos: 'Services',
    quemSomos: 'About Us',
    publicacoes: 'Publications',
    contato: 'Contact',
  },

  idioma: {
    rotulo: 'Language',
    trocarPara: 'View the site in',
  },

  newsletter: {
    titulo: 'Subscribe to our newsletter',
    subtitulo: 'And stay up to date with what matters most.',
    placeholder: 'Enter your e-mail:',
    rotuloCampo: 'E-mail',
    enviar: 'Send e-mail',
    enviando: 'Sending…',
    sucesso: 'Done! Your e-mail has been registered.',
    emailInvalido: 'Please check the e-mail address you entered.',
    erro: 'We could not register you right now. Please write to contato@asscont.com.br.',
    avisoP1:
      'Asscont values your privacy. When you subscribe to our newsletter, your data will be used solely to send Asscont content, news and information.',
    aceite:
      'I agree to the collection and use of the data provided in order to receive the Asscont newsletter. To learn more about how we look after your data, see our',
    avisoLink: 'Privacy Policy',
  },

  rodape: {
    navegacao: 'Navigation',
    inicio: 'Home',
    servicos: 'Services',
    quemSomos: 'About us',
    publicacoes: 'Publications',
    contato: 'Contact',
    legal: 'Legal',
    faq: 'FAQ',
    termos: 'Terms of Use',
    privacidade: 'Privacy',
    trabalheConosco: 'Careers',
    carreiras: 'Explore our careers area',
    redesSociais: 'Asscont on social media',
    copyright: 'Copyright © 2026',
  },
  inicio: {
    heroTagline: 'Tradition, innovation and excellence for nearly 50 years',
    heroTitulo: 'Integrated solutions for business management.',
    heroBotao: 'Learn more',

    redeDestaque: '26th largest',
    redeSubtitulo: 'Accounting network in the world (IAB 2024)',
    redeRotulos: [
      'member firms',
      'countries',
      'continents',
      'different languages',
      'connected partners',
      'professionals',
    ],
    redeChamadaL1: 'Your company in Brazil.',
    redeChamadaL2: 'Connected to the world.',
    redeLegenda: 'Members of IECnet — international network of independent firms',

    servicosTitulo: 'Solutions',
    servicosSub: 'Our services',
    servicosNomes: [
      'Accounting Outsourcing',
      'Tax Management',
      'Payroll BPO',
      'Audit',
      'Corporate Services',
      'And much more',
    ],
    servicosLegenda: 'Explore our services',

    certTitulo: 'Certifications',
    certLinha1: 'Accounting intelligence with',
    certLinha2: 'a standard of excellence',
    selosAlt: [
      'PQEC Executivo Gold — Innovation',
      'PQEC Executivo Gold — Entrepreneurship',
      'PQEC Executivo Gold — Quality',
      'PQEC Executivo Gold — Management',
      'ABNT — Certified System',
    ],

    sobreFotoAlt: 'Corporate buildings',
    sobreTitulo: 'Who we are',
    sobreSub: 'About us',
    sobreP1:
      'With nearly 50 years of experience, Grupo ASSCONT brings together professionals with the highest level of expertise in accounting, auditing, financial BPO, business and corporate registration, forensic accounting, and tax and management consulting.',
    sobreP2:
      'We deliver tailored strategic solutions with confidence, excellence and business insight for Brazilian and multinational companies.',
    sobreP3:
      'Our track record rests on three core principles: technical excellence, close client relationships and a lasting commitment to the quality of the information we produce.',
    sobreP4:
      'ASSCONT is a member of IECnet — International Association of Accounting and Auditing Professionals, one of the most established international associations of independent audit and consulting firms. This connection means closer technical alignment, continuous updating and an integrated view of regulatory and governance trends.',
    sobreLinkServicos: 'Our Services',
    sobreLinkPublicacoes: 'Publications',

    clientesTag: 'Some of our clients',

    fundadorAlt: 'Antonio Carlos Lopes, founder of Asscont',
    diferenciaisL1: 'Competitive',
    diferenciaisL2: 'advantages',
    diferenciais: [
      'Nearly 50 years of experience',
      'Integrated end-to-end structure',
      'Advisory and strategic approach',
      'Strong expertise in tax consulting',
      'International presence (IECnet)',
      'High standard of compliance and governance',
      'Close and personalised relationships',
    ],

    parceriasTitulo: 'International partnerships',
    camaraSub: 'ITALIAN-BRAZILIAN CHAMBER OF COMMERCE',
    camaraTexto:
      "Asscont's international reach is reinforced by the appointment of Antonio Carlos Lopes, the company's director and founder, as representative of the Italian-Brazilian Chamber of Commerce in the state of São Paulo. The appointment strengthens Asscont's connection to the business environment between Brazil and Italy, reinforcing its institutional presence and its ability to support companies in international relations and expansion.",
    camaraLogoAlt: 'Italian-Brazilian Chamber of Commerce',
    iecnetTexto:
      'Asscont is a member of IECnet, an international network founded in 1987 that brings together around 80 firms across six continents. This connection expands its ability to support clients in local and international operations, with access to a global network built on high professional standards, strategic cooperation and qualified support in different markets.',
    iecnetFotoAlt: 'IECnet network meeting',
    forumOfFirmsAlt: 'Member of the Forum of Firms',

    socialKicker: 'Content and updates',
    socialTituloL1: 'On our',
    socialTituloL2: 'channels',
    socialTabsAria: 'Choose the social network',
    socialLinkedinTexto:
      'Keep up with our analyses, updates and exclusive content on LinkedIn.',
    socialLinkedinBotao: 'View LinkedIn',
    socialInstagramTexto:
      "Follow ASSCONT's day-to-day, technical content and news at",
    socialInstagramBotao: 'View Instagram',
    postsLinkedinAria: 'LinkedIn posts',
    postsInstagramAria: 'Recent Instagram highlights',
    postsLinkedinAltModelo: 'ASSCONT LinkedIn post from {data}',
    postsInstagramAlt: [
      'NFS-e in leasing transactions',
      'High performance in practice',
      'PER/DCOMP: certainty before filing',
    ],

    publicacoesTitulo: 'Publications',
    publicacoesAria: 'Asscont publications',
    publicacoesLerMais: 'Read more',

    contatoTitulo: "Let's build safer decisions for your business.",
    contatoLead1:
      'Our team is ready to understand your company\u2019s challenges and point to the safest, most suitable solutions, tailored to you.',
    contatoLead2:
      'With nearly 50 years of experience, ISO 9001:2015 certification and international reach through IECnet, we offer close, advisory-led service aligned with the needs of growing companies.',
    contatoBarueriEnderecoL1: 'Av. Marcos Penteado de Ulhoa Rodrigues, 1.119 | 17th floor',
    contatoBarueriEnderecoL2: 'Suite 1.711 | Tamboré',
    contatoSpEndereco: 'Rua Boa Vista, 254 | 11th floor | Suite 1.101 | Centro | São Paulo',
    contatoLabel: 'Contact',
    horarioLabel: 'Opening hours',
    horarioDias: 'Monday to Friday',
    horarioHoras: '8:30 am to 5:30 pm',

    mapasKicker: 'Where we are',
    mapasTitulo: 'Our offices',
    mapasAjuda: 'Choose an office and open directions straight in Google Maps.',
    mapaUnidade: 'Office',
    mapaEnderecoBarueri:
      'Av. Marcos Penteado de Ulhoa Rodrigues, 1.119 · 17th floor · Suite 1.711 · Tamboré',
    mapaEnderecoSp: 'Rua Boa Vista, 254 · 11th floor · Suite 1.101 · Centro · São Paulo',
    mapaTituloBarueri: 'Map of the ASSCONT office in Barueri',
    mapaTituloSp: 'Map of the ASSCONT office in São Paulo',
    mapaAbrir: 'Open in Google Maps',
  },
  quemSomos: {
    heroTitulo: 'WHO WE ARE',
    heroP1:
      'SINCE 1977, WE HAVE DELIVERED TAILORED STRATEGIC SOLUTIONS WITH SECURITY, EXCELLENCE AND BUSINESS INSIGHT FOR BRAZILIAN AND MULTINATIONAL COMPANIES.',
    heroP2:
      'WE SEEK TO BUILD LONG-TERM RELATIONSHIPS GROUNDED IN TRUST, TRANSPARENCY, TECHNICAL QUALITY AND THE CONTINUOUS CREATION OF VALUE.',

    certAria: 'Certifications',
    certTitulo: 'CERTIFICATIONS',
    certChamada: 'Accounting intelligence with\na standard of excellence',
    certInformacoes: 'Details',
    certVerSobre: 'See details about',
    certModalLabel: 'Certification',
    certModalFechar: 'Close certification details',
    certTitulos: [
      'PQEC Executivo Gold – Entrepreneurship',
      'PQEC Executivo Gold – Management',
      'PQEC Executivo Gold – Innovation',
      'PQEC Executivo Gold – Quality',
      'ABNT Certified System',
    ],
    certDescricoes: [
      'Recognition of expertise in growth strategies, entrepreneurial vision and sustainable business development.',
      'Certifies expertise in business management, strategic planning, leadership and organisational development.',
      'Recognises companies equipped to implement innovation processes, continuous improvement and business transformation.',
      'Certifies the knowledge and application of practices focused on quality management, standardisation and excellence in service delivery.',
      'Confirms that the company holds a Management System certified by ABNT, reinforcing its commitment to quality, compliance and continuous improvement.',
    ],

    pilaresTag: 'PILLARS',
    missaoTitulo: 'MISSION',
    missaoTexto: 'To deliver solutions with\nexcellence, security and agility.',
    visaoTitulo: 'VISION',
    visaoTexto: 'To be a benchmark in accounting\nand advisory services.',

    propositoAntes: 'OUR',
    propositoDestaque: 'PURPOSE',
    propositoResto:
      'IS TO MEET CLIENT NEEDS WITH EXCELLENCE,\nDRIVING THE CONTINUOUS IMPROVEMENT OF PROCESSES, OPERATIONAL\nEFFICIENCY AND THE DEVELOPMENT OF BUSINESSES AND PEOPLE.',

    valoresL1: 'DISCOVER',
    valoresL2: 'OUR',
    valoresL3: 'VALUES',
    valorCompromissoTitulo: 'Commitment',
    valorCompromissoTexto:
      "Asscont's commitment\nis to excellence in\nservice and to the\nsatisfaction of our\nclients in every\ninteraction.",
    valorResponsabilidadeTitulo: 'Responsibility',
    valorResponsabilidadeTexto:
      'We take on the\nresponsibility of making\na positive impact on\nsociety and the\nenvironment, promoting\nsustainable and fair\npractices',
    valorEticaTitulo: 'Ethics',
    valorEticaTexto:
      'The basis of everything\nwe do, ensuring\ntransparency and\nbalance across all\nprofessional and\npersonal relationships.',

    experienciaAntes: 'ASSCONT\u2019s',
    experienciaDestaque: 'experience',
    experienciaResto: 'at the service of\nyour company and your business',
    metricaUnidades: ['years', 'billion', 'countries', '', ''],
    metricaRotulos: [
      'of experience',
      'in revenue\nunder management',
      'with client companies',
      'employees under management',
      'clients served',
    ],

    depoimentosAria: 'Client testimonials',
    depoimentoLerAria: 'Read the full testimonial from',
    depoimentoMais: 'Read full testimonial',
    depoimentoFechar: 'Close testimonial',
    /* vazio: a ASSCONT autorizou a tradução dos depoimentos */
    depoimentosOriginal: '',

    depoimentosTraduzidos: {
      recepta: {
        cargo: 'President and CEO',
        texto: `Dear Antonio Carlos and dear Asscont team,

It is a pleasure to share with you my view of the quality of the services provided to Recepta over more than 20 years of collaboration.

Throughout this period, working with Asscont has fully met our expectations. There has been no request from Recepta that was not satisfactorily handled, for which we are very grateful.

So all that remains is to congratulate the excellent Asscont team.`,
      },
      moma: {
        cargo: 'CEO | MOMA',
        texto: `Over the past 15 years, Asscont has been far more than the firm responsible for Moma's accounting. It has become a partner we trust completely, one that gives us confidence to make decisions and lets us focus our efforts on growing our business.

Throughout that time we have always found an extremely competent, up-to-date and committed team, able to guide us clearly on accounting, tax, labour and corporate matters. More than responding to day-to-day demands, Asscont works preventively, consultatively and strategically, anticipating scenarios and offering consistent solutions.

Asscont's great strength lies in the combination of technical excellence and close service. It is rare to find a firm that can maintain, over so many years, the same standard of quality, responsiveness and dedication in its client relationships.

For Moma, Asscont means peace of mind, credibility and a long-term partnership. We are proud of this relationship built over 15 years and recommend Asscont to any company looking for a serious, competent partner committed to its clients' success.`,
      },
      comscore: {
        cargo: 'Finance Manager',
        texto: `Over the years, Asscont has become more than a service provider to our company: it is a true business partner.

In an increasingly complex and dynamic regulatory environment, having a highly qualified, committed and always available team makes all the difference. Asscont gives us confidence in its accounting, tax, labour and corporate guidance, allowing us to make decisions with certainty and keep our obligations in compliance.

I would also highlight the quality of the advice provided and the responsiveness of the service. We have always been treated with professionalism, courtesy and a genuine interest in finding the best solution for each situation, however complex.

Asscont's great strength is its people. Their dedication, technical knowledge and close relationships with clients create a partnership based on trust, transparency and excellence.

Our sincere thanks to everyone at Asscont for the constant support and for contributing to the growth and security of our company's operations.`,
      },
      bichuetti: {
        cargo: 'Business Consultant',
        texto: `I first met Antônio Carlos and Asscont in 1983. In the beginning it was guidance on setting up Bichuetti Consultoria Empresarial - BCE and on how to keep records fully compliant with the law, but also valuable advice on something widely debated today in corporate governance: the separation between family, company and ownership. Over these years we have had professional and personal support that always gave us the impression that we were Client #1; and I believe everyone advised by Asscont feels the same. I feel privileged by 43 years of partnership and by the friendship I have built with Antônio Carlos, and now with Bruno as well. Congratulations and thank you to the whole Asscont team!`,
      },
      'milton-terra': {
        cargo: 'Chief Operating Officer',
        texto: `Over the past 20 years we have had, in ASSCONT, a secure and reliable accounting partner that supported the solid growth of our company.

Across every area (tax, accounting, corporate taxation and HR) we have always had impeccable service — fast, accurate and delivered by a team of high technical quality.

I have always heard in the market how hard it is to find a serious, highly competent firm to provide this kind of support, and ASSCONT is one of the very few companies I would recommend without any fear of being wrong.`,
      },
      'arthur-brandi': {
        cargo: 'Lawyer',
        texto: `The solid partnership built between our firm and ASSCONT over many years rests on fundamental pillars: mutual trust, impeccable technical rigour and ASSCONT's consistent professional efficiency.

Having the advisory support and operational excellence of the ASSCONT team in accounting, tax, labour and corporate matters gives us complete security, peace of mind and the certainty that all legal obligations are being strictly met. That security lets us devote our full attention to practising law and serving our clients.

Beyond the high level of technical expertise and the preventive, strategic nature of ASSCONT's advice, the firm's great strength lies in the relationship: close, dynamic, responsive and genuinely human service, marked by a readiness to understand and meet our specific needs.

It is an honour to see our path intertwined with these 48 years of history and to follow closely the continuous evolution, modernisation and refinement of a company like ASSCONT, a benchmark for integrity, commitment and quality.`,
      },
      'adega-alentejana': {
        cargo: 'Administrative and Financial Director',
        texto: `Throughout our partnership, which began in 2021, Asscont has established itself as far more than a service provider: it is a strategic partner, committed to the highest standards of efficiency, compliance and technical excellence.

The support provided in accounting, tax, labour and corporate matters has been essential in allowing Adega Alentejana to maintain secure management aligned with best practice. This partnership contributed directly to important recognitions from regulatory bodies, such as the A+ rating in the Brazilian Federal Revenue Service's Sintonia Programme, the renewal of our status as an AEO (Authorised Economic Operator) partner company, the A+ rating in the SEFAZ-SP Compliance Programme, and positive, consistent results in independent audits.

In an increasingly complex and challenging business environment, having a highly qualified, accessible and committed technical team gives us the peace of mind we need to focus our efforts on growing the business.

We congratulate Asscont on its 48-year track record, built with integrity, competence and trust. We are glad to be part of this story and recommend its work to companies seeking a solid, reliable and results-driven partnership.`,
      },
      'grupo-maya': {
        cargo: 'CEO | Grupo Maya',
        texto: `The Asscont team is made up of highly qualified and dedicated professionals, led by Mr Antônio Carlos, who brings extensive business and corporate experience. We can say that the firm is deeply committed to delivering the best accounting, tax, labour and corporate advice, conveying complete security and confidence to its partners.`,
      },
      mam: {
        cargo: 'Financial Director',
        texto: `Asscont has served the Museu de Arte Moderna, MAM-SP, for more than six years. In this period, important steps were taken to improve the museum's accounting practices, and the partnership with Asscont was essential to that process. At critical moments — implementing a new accounting system, keeping up with changes in tax legislation, and the major challenge of running the museum with its building closed for refurbishment — we could count on Asscont's support and professionalism, always open to dialogue and willing to support the museum's team through these challenges. A relationship of mutual trust was established between the museum and the consultancy teams. The quality of the consultancy's work is also recognised elsewhere, including by the museum's Audit Committee and by the firm that carries out the annual audit of its financial information.`,
      },
      'studio-gamba': {
        cargo: 'Partner | Studio Gamba Consultoria Empresarial',
        texto: `Congratulations, Antonio Carlos: we are in this together!

YOU ARE A PARTNER OF INESTIMABLE VALUE`,
      },
      'celso-tomanik': {
        cargo: 'Business Consultant',
        texto: `I have been an Asscont client for more than 25 years. In that time Asscont has been instrumental to the development of my businesses. I think one of the biggest mistakes entrepreneurs make is looking for a "cheap" or purely digital firm to simply "do my accounting". Asscont has always brought enormous value in its advice and in precise execution — 25 years without a single tax or labour incident. That is priceless! Its professionals are dedicated, attentive and always a step ahead.`,
      },
      techsearch: {
        cargo: 'Partner and Senior Consultant',
        texto: `Dear Antonio Carlos,

We have known Asscont for more than 25 years and have been very well served throughout all that time. It is a serious firm, always doing its best to meet the Client's needs.

Kind regards.`,
      },
      abralimp: {
        cargo: 'Client Relations Coordinator',
        texto: `For more than 20 years, Asscont has been a strategic partner to ABRALIMP, contributing consistently to the strength of our management and to the reinforcement of our governance.

Throughout this journey we have always had a highly qualified team that conveys security and confidence in its accounting, tax, labour and corporate guidance. More than an accounting advisor, Asscont helps us maintain the high standards of transparency that are part of ABRALIMP's principles, ensuring compliance, credibility and peace of mind in our work.

This partnership of more than two decades is marked by commitment, availability and a close relationship — factors that make all the difference for an organisation like ours, responsible for representing the professional cleaning market and organising major events such as HIGIEXPO.

We are proud of this history built together and recommend Asscont for the excellence of its services, the competence of its team and the confidence it inspires in its clients.`,
      },
    },

    apoioTag: 'SOCIAL SUPPORT',
    apoioLink: 'Get to know it and support it too!',
    blandinaTexto:
      'A non-profit organisation working since 1952 on the development of children,\nadolescents and young people in situations of social vulnerability, promoting education,\nstronger bonds and citizenship through socio-educational programmes.',
    blandinaFotoAlt: 'Activities at Instituto Blandina Meirelles',
    olhinhosTexto:
      'Dedicated to raising awareness of retinoblastoma, the initiative promotes\ninformation, guidance and education to encourage early diagnosis, an essential\nstep in saving lives and preserving children\u2019s eye health.',

    parceirosTag: 'NATIONAL PARTNERS',
    parceirosAria: 'National partners',
    parceirosTextos: [
      'A benchmark in accounting technology, developing solutions that automate processes and boost the efficiency of accounting firms.',
      'A business management platform combining ERP and financial services, simplifying processes and supporting business growth.',
      'A Business Intelligence specialist that turns data into strategic dashboards to support smarter, more efficient decisions.',
      'A corporate law firm offering strategic legal solutions with technical excellence and a business-focused approach.',
      'A law firm with a multidisciplinary practice, offering tailored legal solutions focused on preventing and resolving disputes, protecting rights and building solid relationships.',
      'A law firm operating nationally and internationally, specialised in corporate, regulatory and strategic legal advice for organisations across different sectors of the economy.',
      'A corporate law firm that develops legal intelligence to make business possible, combining technical knowledge, innovation and work on highly complex matters.',
      'A firm specialised in Corporate and Company Law, with tailored work on transactions, reorganisations, deals and corporate matters of varying complexity.',
      'A consultancy specialised in the incorporation, structuring and administrative and asset management of Brazilian companies, supporting foreign investors seeking to operate in Brazil.',
    ],
  },
  trabalheConosco: {
    heroEyebrow: 'São Paulo · On-site',
    heroTitulo: 'Join our team.',
    heroTexto:
      'ASSCONT is growing and looking for people who want to build a solid career in accounting, tax, payroll and technology — with purpose and real progression.',
    heroBotao: 'See open roles',

    numerosAria: 'ASSCONT in numbers',
    numerosRotulos: ['Open roles', 'On-site in SP', 'Benefits included', 'Career path'],
    numeroCarreira: 'Individual',

    introEyebrow: 'Why ASSCONT',
    introTitulo: 'Good people do excellent work.',
    introTexto:
      'We value close relationships, responsibility, technical knowledge and continuous improvement. We want everyone to find room to contribute, learn and grow alongside the company.',
    introFotoAlt: 'ASSCONT corporate environment',
    badgeTitulo: 'Since 1977',
    badgeTexto: 'experience that grows with people',

    culturaAria: 'Our culture',
    valoresTitulos: ['Continuous development', 'Teamwork', 'Excellence with purpose'],
    valoresTextos: [
      'An environment that values learning, technical updating and professional growth.',
      'Collaboration across teams, closeness and knowledge sharing are part of our routine.',
      'We pursue quality, responsibility and security in everything we deliver to our clients.',
    ],

    vagasEyebrow: 'Featured roles',
    vagasTitulo: 'Our most in-demand roles',
    vagasNota:
      'All positions are on-site in São Paulo/SP, from 8:12 am to 6:00 pm, Monday to Friday.',
    destaqueTag: 'Featured',
    verDetalhesCandidatar: 'See details and apply',
    semVagas:
      'There are no open positions right now. Send us your résumé and we will let you know when a matching opportunity opens.',
    enviarCurriculo: 'Send résumé',

    listaAria: 'All roles',
    listaEyebrow: 'All roles',
    listaTitulo: 'More opportunities for you',
    verDetalhes: 'See details',

    vagasOriginal:
      'Role descriptions are shown in Portuguese: these are on-site positions in Brazil whose day-to-day work is conducted in Portuguese.',

    beneficiosAria: 'Benefits',
    beneficiosEyebrow: 'Why ASSCONT?',
    beneficiosTitulo: 'Benefits that make a difference day to day',
    beneficiosTitulos: [
      'Meal allowance',
      'Full health cover',
      'Life insurance',
      'Birthday day off',
      'Wellhub',
      'University partnership',
      'SESC membership',
      'Central location',
    ],
    beneficiosTextos: [
      'R$ 35.00 for each working day',
      'Medical and dental cover with a 50% subsidy',
      'Protection for you',
      'A day off on your special day, no need to ask',
      "Access to Brazil's largest gym and wellbeing network",
      'Discounts at partner institutions to support your continued professional development',
      'Access to culture, leisure, sport and services',
      'Office in São Paulo/SP, Monday to Friday',
    ],

    processoEyebrow: 'Next step',
    processoTitulo: "Didn't find the right role?",
    processoTexto:
      'Send your CV to our HR team. We keep your details on file and get in touch as soon as an opportunity matching your profile comes up.',
    processoBotao: 'Talk to HR',
    processoAssunto: 'Talent pool — ASSCONT',

    modalFechar: 'Close role',
    fichaHorario: 'Hours',
    fichaRegime: 'Arrangement',
    fichaFormacao: 'Education',
    fichaNivel: 'Level',
    modalAtividades: 'Responsibilities',
    modalDesejavel: 'Desirable',
    modalConhecimentos: 'Skills',
    modalCta: 'I want to apply',
    candidaturaAssunto: 'Application',
  },
  servicos: {
    heroFotoAlt: 'Professional using a calculator',
    heroTitulo: 'Integrated solutions for\nyour business challenges.',
    heroTexto:
      'Experience, technical knowledge and an advisory approach to\nsupport your company with confidence, efficiency and strategic insight.',
    heroBotao: 'Get in touch',

    setoresTitulos: [
      'Industry and Commerce',
      'Services',
      'Technology Companies and Startups',
      'Non-profit Sector',
    ],
    setoresTextos: [
      'Experience serving industrial, commercial, importing and distribution companies across a wide range of sectors.',
      'Experience serving service companies, including advertising and communications agencies and a broad range of other specialised services.',
      'Experience serving technology companies, digital businesses and start-ups.',
      'Experience serving non-profit organisations such as museums, foundations, associations and NGOs.',
    ],
    setorLink: 'Meet our clients',

    oferecemosTitulo: 'What we offer',
    oferecemosSub: 'Experience that builds trust. Work that creates value.',
    oferecemosTexto:
      'For nearly 50 years we have combined technical knowledge, strategic vision and close service to support companies of all sizes and segments.\nOur integrated approach lets us understand each business as a whole, offering tailored solutions, confident decisions and support at every stage of management.',

    servicoTitulos: [
      'Accounting Outsourcing',
      'Tax Management',
      'Payroll BPO',
      'Audit',
      'Financial BPO',
      'Corporate Services',
      'Forensic Accounting',
      'Tax Consulting',
      'Management Consulting',
    ],
    servicoTextos: [
      'Full accounting management, focused on compliance and decision support.',
      'Tax calculation and management of tax obligations, focused on efficiency and risk mitigation.',
      'Full management of payroll and labour routines.',
      'Financial statement audits, agreed-upon procedures and due diligence.',
      'Structured financial management for control, security and predictability.',
      'Articles of association, bylaws, company registration, valuation reports, mergers and acquisitions.',
      'Forensic accounting work, including expert accounting reports and technical accounting opinions.',
      'Beyond day-to-day routines, ASSCONT also offers:',
      'We turn data into management strategies for decision-making.',
    ],
    servicoAlts: [
      'Bookkeeping on a computer',
      'Analysis of tax documents',
      'HR team at work',
      'Review of financial statements',
      'Financial analysis meeting',
      'Statue of justice',
      'Analysis of forensic documents',
      'Tax consulting meeting',
      'Team analysing management indicators',
    ],

    gestaoFiscalItens: [
      'Tax calculation',
      'Ancillary tax obligations',
      'Tax planning',
      'Support during tax audits',
    ],
    bpoTrabalhistaItens: [
      'Payroll',
      'eSocial and payroll charges',
      'Hiring and terminations',
      'Preventive advisory',
    ],
    bpoFinanceiroItens: [
      'Accounts payable and receivable',
      'Bank reconciliation',
      'Cash flow',
      'Financial reporting',
    ],
    consultoriaTributariaItens: [
      'Interpretation of legislation',
      'Tax queries',
      'Support on specific projects',
      'Analysis of regulatory impacts',
      'Improvement recommendations',
    ],
    reformaTributariaTitulo: 'Brazilian Tax Reform',
    reformaTributariaItens: [
      'Continuous legislative monitoring',
      'Regular executive meetings',
      'Assessment of the impact on operations',
    ],
    consultoriaGestaoItens: [
      'We analyse your company\u2019s current financial and tax health',
      'We design tailored strategies to cut costs and streamline routines',
    ],
    contrate: 'Hire us',

    faqTitulo: 'FAQ',
    faqPerguntas: [
      'What services does ASSCONT offer?',
      'What kind of companies does ASSCONT serve?',
      'How does switching from my current accountant to ASSCONT work?',
      'Who looks after my account day to day?',
      'How does ASSCONT keep my data secure?',
      'Does ASSCONT serve companies with operations abroad?',
    ],
    faqRespostas: [
      'Accounting outsourcing, tax management, payroll BPO, financial BPO, and legal and corporate BPO. We also work in consulting, auditing and forensic accounting.',
      'Industry and commerce, services and the non-profit sector, technology and innovation. Our client base includes more than 600 companies across 6 countries, from museums to importers.',
      'We take on the transition: we assess the company\u2019s accounting and tax position, identify outstanding items and set the migration schedule before starting the routines.',
      'Each client has a dedicated team with a direct technical lead. You never go through a call centre to reach the people doing your work.',
      'We are ISO 9001 certified, with audited processes and access control over each client\u2019s information.',
      'Yes. We are members of IECnet and represent the Italian-Brazilian Chamber of Commerce in the state of São Paulo, which allows us to support operations between Brazil and other markets.',
    ],

    ctaTitulo: 'Book a meeting',
    ctaBotao: 'Get in touch',
  },

  blog: {
    heroKicker: 'Asscont content',
    heroTitulo: 'Publications',
    heroSub: 'Information for safer business decisions.',
    lerMais: 'Read more',
    voltar: 'All publications',
    falarBotao: 'Talk to Asscont',
    artigos: {
      'fraudes-bancarias-deducao-imposto-renda': {
        titulo: "Bank fraud in companies: can the losses be deducted from Income Tax?",
        resumo: "The digitalisation of banking operations has brought agility, productivity and efficiency to companies. However, it has also increased organisations' exposure...",
        texto: "The digitalisation of banking operations has brought agility, productivity and efficiency to companies. However, it has also increased organisations' exposure to the risk of financial fraud.\n\nUnauthorised transfers, tampered payment slips (boletos), Pix scams and fraudulent payment requests made in the name of suppliers or executives are part of an increasingly complex business reality.\n\nWith advances in artificial intelligence, including the reproduction of voices, images and messages, identifying these frauds has become an even greater challenge.\n\nBeyond the financial impact, these incidents raise a tax question that few business owners are aware of: when a company suffers bank fraud and cannot recover the funds, can this loss be deducted when calculating Corporate Income Tax?\n\nIn certain circumstances, the answer is yes.\n\n## What does tax law establish?\n\nArticle 47, § 3, of Law No. 4,506/1964, reproduced in Article 376 of Decree No. 9,580/2018 — the Income Tax Regulation — sets out conditions for deducting losses arising from embezzlement, misappropriation and theft committed by employees or third parties.\n\nThe law makes this possibility conditional on an inquiry opened under labour legislation or on a complaint filed with the police authority.\n\nIn this context, certain losses arising from bank fraud may be considered deductible in calculating the IRPJ (Corporate Income Tax) and the CSLL (Social Contribution on Net Profit) of companies taxed under Actual Profit (Lucro Real).\n\nThis deductibility, however, is not automatic. It is necessary to assess the nature of the offence, prove that the loss actually occurred and meet the legal requirements.\n\nNot every type of fraud or swindle is expressly covered by the law, which makes an individual analysis of each incident essential.\n\n## What could the tax impact be?\n\nFor companies taxed under Actual Profit, considering the standard IRPJ rates, its surcharge and the Social Contribution on Net Profit (CSLL), recognising the loss as deductible may represent a tax reduction of up to 34% of the amount of the loss.\n\nConsider a hypothetical situation in which a company has suffered bank fraud of R$ 500 thousand, with no reimbursement:\n\n- Loss resulting from the fraud: R$ 500,000;\n- Potential reduction in IRPJ (15%): R$ 75,000;\n- Potential reduction in the IRPJ surcharge (10%): R$ 50,000;\n- Potential reduction in CSLL (9%): R$ 45,000.\n\nIn this scenario, the potential tax reduction would be R$ 170 thousand, resulting in a net economic loss of R$ 330 thousand.\n\nThe example assumes a company with enough taxable profit to fully absorb the deduction and subject to the Income Tax surcharge.\n\nIf the company is recording a tax loss, any benefit may arise in later periods, subject to the legal rules and limits on loss offsetting.\n\nFor companies taxed under Presumed Profit or Simples Nacional, recognising these losses in the accounts does not, as a rule, directly reduce taxes.\n\nIt is important to stress that this possibility does not represent a reimbursement of the amounts lost, but a possible reduction in the economic impact of the fraud.\n\n## The first steps make a difference\n\nThe company's actions from the moment the fraud is identified are fundamental both to improve the chances of recovering the funds and to secure the documentation needed for the accounting and tax treatment of the loss.\n\nThe main measures that deserve attention include:\n\n- Immediately notifying the financial institution and formally disputing the transactions;\n- Assessing whether the Special Return Mechanism (Mecanismo Especial de Devolução – MED) can be triggered, in frauds involving Pix;\n- Reporting the incident to the police authority;\n- Preserving statements, receipts, messages and other evidence;\n- Involving management, legal counsel and the accounting team;\n- Containing the risk of further incidents.\n\nActing quickly on these steps can help recover the funds and properly characterise the loss of assets.\n\n## Documentation as a tool for tax security\n\nOne of the main tax risks relates to insufficient documents proving the nature and the actual occurrence of the loss.\n\nSimply recording the loss in the accounts, or the financial institution's refusal to reimburse, is not enough, on its own, to ensure its deductibility.\n\nBuilding an organised set of documents is fundamental to support the accounting and tax treatment adopted.\n\nThis material may include police reports, bank statements, dispute protocols, statements from the financial institution, internal reports, information on any insurance coverage and technical grounds.\n\nMore than a formality, organising this information contributes to tax security and to the transparency of business decisions.\n\n## Is it necessary to wait for a lawsuit to end?\n\nArticle 376 of the Income Tax Regulation does not expressly require, as a condition for the deduction, that all legal measures to recover the funds be exhausted or that there be a final court decision.\n\nDepending on the circumstances, there are grounds to support recognising the loss before any legal proceedings have ended.\n\nHowever, it is essential to assess whether the loss is effectively characterised, whether there is a right to reimbursement that could be recognised in the accounts as an asset, and whether the legal conditions for the deduction have been met.\n\nThis analysis must follow the applicable accounting standards, including CPC 25 (the Brazilian standard on provisions and contingent liabilities and assets), when contingent assets are involved.\n\nIf amounts previously deducted are later recovered, they must receive the corresponding accounting and tax treatment and will, as a rule, form part of taxable income.\n\n## The tax deduction does not replace seeking reimbursement\n\nThe possibility of a tax deduction does not remove any right the company may have to seek recovery of the funds from the financial institution.\n\nFailures in security mechanisms, transactions inconsistent with the company's usual profile and shortcomings in authentication procedures are circumstances that may call for legal assessment.\n\nThe bank's administrative refusal does not necessarily mean the end of the possibilities of recovery.\n\nThe tax treatment of the loss and the pursuit of reimbursement are separate fronts that should be assessed in an integrated way.\n\n## Prevention, internal controls and corporate governance\n\nGiven the growing sophistication of electronic fraud, financial security cannot depend solely on the mechanisms offered by banks.\n\nPractices that help protect companies' assets include:\n\n- Segregation of responsibilities for preparing, approving and executing payments;\n- Dual approval for significant financial transactions;\n- Confirmation of changes to suppliers' bank details through independent channels;\n- Multi-factor authentication and periodic review of access permissions;\n- Daily bank reconciliation;\n- Training employees on electronic fraud;\n- Setting up internal incident response protocols.\n\nSpecial attention should be paid to urgent payment requests, even when they appear to come from partners, directors or executives.\n\nWith the technology available today, a message, a phone call or even an apparently legitimate image should not be considered, on its own, sufficient to authorise a financial transaction.\n\n## Financial security is a management responsibility\n\nProtecting the company's assets is not the exclusive responsibility of the finance or information technology departments.\n\nIt is up to management to establish policies, procedures, limits of authority and oversight mechanisms consistent with the organisation's risks.\n\nA lack of internal controls, excessive concentration of powers and informality in authorising payments can significantly increase the company's exposure.\n\nFinancial security needs to be part of the organisational culture and present in decisions at every level of management.\n\n## Accounting as a tool for asset protection\n\nWhen bank fraud occurs, three fronts deserve attention: recovering the funds, properly documenting the incident and assessing the legal possibilities for reducing the tax impact of the loss.\n\nIntegrating these fronts highlights the importance of accounting that goes beyond meeting tax obligations.\n\nMore than recording events, accounting helps interpret scenarios, identify risks and provide technical support for business decisions.\n\nAt ASSCONT, we believe that accounting intelligence is a fundamental part of governance, asset protection and sound decision-making.\n\nEach incident has its own particularities that require specialised accounting, tax and legal assessment.",
        categoria: "Tax and corporate law",
      },
      'mineracao-terras-raras-legado': {
        titulo: "Mining and rare earths: will Brazil leave a legacy of prosperity or just a big hole?",
        resumo: "Brazil is facing a historic opportunity for economic development. Growing global demand for rare earths and strategic minerals places the country...",
        texto: "Brazil is facing a historic opportunity for economic development. Growing global demand for rare earths and strategic minerals places the country in a privileged position, but it also highlights the need to rethink our model of mineral exploitation, wealth distribution and asset management.\n\nA few years ago, I wrote an article questioning the importance of mining for the Brazilian economy and, above all, the legacy this activity leaves for the cities and populations directly involved.\n\nSince then, the geopolitical dispute over natural resources, the energy transition, the advance of artificial intelligence and the need for secure supply chains have made this discussion even more relevant.\n\nBrazil has an extraordinary opportunity. But are we prepared to seize it with responsibility, intelligence and a long-term vision?\n\n## Brazil's potential in the face of a new global reality\n\nAccording to the 2026 Brazilian Mineral Summary (Sumário Mineral Brasileiro), published by the National Mining Agency (ANM), Brazil has approximately 11.5 million tonnes of proven and probable rare earth reserves, representing 15.2% of world reserves and ranking second, behind only China.\n\nRare earths comprise a group of 17 chemical elements that are essential for a range of technological applications, including:\n\n- Electric vehicles and high-efficiency motors;\n- Wind turbines and power generation systems;\n- Electronic and telecommunications equipment;\n- Robotics and industrial automation;\n- Medical equipment;\n- Aerospace industry and defence systems.\n\nIn addition to rare earths, Brazil has significant reserves and production of other strategic minerals, such as niobium, lithium, graphite, nickel, manganese and copper.\n\nThe international dispute over access to these raw materials goes beyond commercial interests. It is also a matter of sovereignty, economic security and geopolitical positioning.\n\n## Having mineral wealth does not make a country rich\n\nThere is a fundamental difference between having natural resources and knowing how to turn them into permanent economic wealth.\n\nHistorically, Brazil has been efficient at extracting and exporting raw materials, but it has not always shown the same ability to turn these resources into technological, industrial and social development.\n\nAccording to data released by the ANM in October 2026, Brazil produced 326 tonnes of rare earths in the form of oxide concentrate in 2025, exporting US$ 14.9 million in concentrates while importing US$ 30.6 million in products from the industry that processes these elements.\n\nThis reality highlights a structural challenge: we have the raw material, but we still need to develop industrial and technological capabilities to add value to these resources.\n\nWe cannot repeat an economic model in which we export natural wealth and import industrialised products that incorporate knowledge, technology and value generated in other countries.\n\nWealth lies not only in what we take from the ground but, above all, in what we are able to produce from these resources.\n\n## What actually remains for mining towns?\n\nOver the decades, many Brazilian cities have hosted mining activities that generated billions of reais in wealth.\n\nHowever, how many of these cities have managed to build an economy independent of mining? How many have built up financial reserves for future generations? How many are actually prepared for the end of these activities?\n\nThis is not about denying the economic benefits of mining, but about questioning our ability to turn temporary benefits into permanent development.\n\nA city that receives funds from mineral exploitation for decades should reach the end of that cycle with a diversified economy, adequate infrastructure and a population better prepared for the future.\n\nUnfortunately, this has not always been the legacy observed.\n\n## The responsibility of public management\n\nResponsibility for the development of mining regions cannot be attributed exclusively to the companies operating there.\n\nStates and municipalities also play a fundamental role in managing the funds arising from this activity.\n\nIn 2025, collections of the Financial Compensation for the Exploitation of Mineral Resources (CFEM), known as mining royalties, reached R$ 7.91 billion.\n\nOf this amount, approximately R$ 5.92 billion was transferred to municipalities and R$ 1.17 billion to the States.\n\nThese are substantial funds, whose management requires planning, transparency and responsibility for public assets.\n\nThe discussion, therefore, should not be limited to how much mining companies pay for mineral exploitation. It is equally necessary to assess the quality of the management of the funds collected.\n\nAccountability to society needs to go beyond showing how much was received and spent. It is necessary to show what economic, social, educational and environmental assets have actually been built.\n\n## Mineral wealth also belongs to future generations\n\nMineral resources are finite. Once extracted, they will no longer be available to future generations.\n\nFor this reason, I believe that revenues from mineral exploitation should receive differentiated treatment in public administration.\n\nWe are converting a non-renewable natural asset into financial resources. Consuming these resources entirely in the present, without building other forms of assets, means compromising future economic opportunities.\n\nA public administrator should have the same concern as a responsible business administrator: to preserve the assets entrusted to them and create the conditions for their continuity.\n\nPolitical terms are temporary. The consequences of decisions taken during those terms may last for many decades.\n\n## Endowment funds: an alternative for permanent development\n\nI advocate that States and municipalities that benefit significantly from mineral exploitation should set up long-term endowment funds, financed by a share of the revenues from this activity.\n\nThese funds should have clear governance rules, professional management, transparency, independent oversight and safeguards against indiscriminate use.\n\nNorway offers an important international reference, even though it relates to oil and gas. The country understood that the exploitation of non-renewable natural resources could help build financial assets for future generations.\n\nWhy not develop similar mechanisms, adapted to the Brazilian reality?\n\nA city that built up financial assets during decades of mineral exploitation could generate revenue even after mining ends, helping to finance education, develop new economic activities and reduce dependence on government transfers.\n\nThat would truly turn mineral wealth into prosperity.\n\n## Post-mining planning must begin before the first tonne is extracted\n\nThe economic future of a mining region needs to be discussed from the very design of the project.\n\nThis planning should involve companies, public managers, educational institutions, civil society representatives and directly affected communities.\n\nAmong the measures I consider essential are:\n\n- Setting up endowment funds and long-term financial reserves;\n- Investment in education, vocational training and research;\n- Development of new regional economic vocations;\n- Incentives for mineral processing industries to set up locally;\n- Encouragement of entrepreneurship and economic diversification;\n- Development of infrastructure that remains useful after the mines close;\n- Progressive environmental recovery of the areas exploited;\n- Setting indicators for reducing economic dependence on mining.\n\nThese commitments need to be linked to long-term planning instruments, with public monitoring and continuity regardless of changes of government.\n\nWaiting for a mine to be exhausted before discussing a city's economic future means losing an important part of the development opportunities.\n\n## The responsibility of mining companies\n\nMining companies have a legitimate right to a return on the capital invested, considering the business, technological, financial and operational risks involved.\n\nWe should not create conditions that make productive investment unviable. However, corporate responsibility cannot be limited to paying taxes and royalties and formally complying with legal requirements.\n\nMine closure planning, environmental recovery, the safety of tailings structures and the economic preparation of the affected regions need to be part of the assessment of projects from their conception.\n\nIt is also necessary to discuss financial guarantee mechanisms that ensure funds for meeting environmental obligations, including in the event of the insolvency of the mining companies.\n\nThe tragedies of Mariana and Brumadinho showed the scale of the economic, human and environmental costs of a poorly conducted activity.\n\nThe economic results of mining cannot be appropriated by the private sector while its environmental and social losses are transferred to society as a whole.\n\n## Indigenous lands and responsibility towards communities\n\nThe discussion about Brazil's mineral potential also requires attention to the rights of Indigenous peoples.\n\nThe economic or strategic relevance of certain minerals cannot automatically override the constitutional rights of these communities, the preservation of their cultures and their relationship with the land.\n\nAny discussion about possible exploitation, subject to constitutional and legal conditions, must take into account the effective participation of the affected communities, their autonomy and the environmental and social impacts involved.\n\nMore than discussing financial participation in the results, it is necessary to reflect on governance mechanisms that respect the choices of these peoples and contribute to the development of future generations.\n\n## Brazil needs a national strategy\n\nA mineral extraction policy alone is not enough to guarantee the country's economic development.\n\nWe need a strategy that simultaneously addresses responsible exploitation, industrial development, technological sovereignty, professional training, environmental preservation and the prosperity of mining communities.\n\nBrazil must create conditions to attract domestic and international investment, but it needs to negotiate the exploitation of its mineral assets with a strategic vision.\n\nThe world's major powers are interested in our natural resources because they recognise their importance for the future of their own economies.\n\nIt is up to us to ensure that these same resources are equally important for the future of the Brazilian economy.\n\n## What should the true legacy of Brazilian mining be?\n\nWe need to establish a new way of assessing the success of mining.\n\nIn addition to the volume extracted, corporate profits, exports and tax collection, we should track indicators such as:\n\n- Changes in the population's quality of life;\n- Financial assets built up by States and municipalities;\n- Educational and professional training;\n- Diversification of economic activities;\n- Reduction of dependence on mineral revenues;\n- Environmental recovery;\n- Capacity to generate jobs and income after the mines close.\n\nPublic managers should periodically present society with a true balance sheet of the legacy of mining.\n\nHow much mineral wealth was consumed? How much financial wealth was built up? How much was invested in education, technology, infrastructure and economic development?\n\nAnd, above all, what is the outlook for these cities when mining ceases to exist?\n\n## Mineral exploitation is finite. The prosperity it brings should not be.\n\nI am not against mining. On the contrary, I recognise its extraordinary importance for Brazil's economic development.\n\nWhat I question is our ability to manage this wealth with competence, responsibility and a long-term vision.\n\nEconomic development must be built with planning, technical knowledge, fiscal responsibility and a commitment to people.\n\nWhen the last tonne of ore is taken from a Brazilian city, we should find a better-prepared population, a diversified economy, financial assets built up and an environment properly restored.\n\nIf, after decades of exploitation, all that remains is a big hole, tailings and a population without prospects, we will have failed as a society, as public managers and as a nation.\n\nWith rare earths and other strategic minerals, Brazil has a new opportunity to do things differently.\n\nWe cannot waste it.",
        categoria: "Economic outlook",
      },
      'caso-kitchens-moveis-planejados': {
        titulo: "The Kitchens case and the challenges of the custom furniture sector: selling a lot does not mean making money",
        resumo: "Difficulty in knowing one's own costs, inadequate pricing and the false sense of prosperity created by advance payments pose significant risks to the sustainability of companies in the sector.",
        texto: "The recent court-supervised reorganisation (recuperação judicial) of Kitchens, a traditional Brazilian maker of high-end custom furniture, approved for processing in November 2026 and involving approximately R$ 300 million in debt, of which around R$ 190 million relates to amounts paid by customers for orders not delivered, raises relevant questions for business owners in the segment.\n\nRegardless of the specific reasons that led the company to this situation, and without any intention of diagnosing its causes, the episode allows us to address structural issues that, over decades of ASSCONT's work with companies in this segment, have always concerned us.\n\n## The difficulty of knowing one's own costs\n\nOne of our greatest concerns, on the many occasions on which we have advised companies in the custom furniture sector, has always been the ability of these organisations to know their own costs precisely and, consequently, to set their selling prices appropriately.\n\nThis is an activity with a high degree of customisation, in which each project has its own characteristics, different levels of complexity and particularities that directly affect its profitability.\n\nWe have always asked business owners in this segment a seemingly simple question:\n\nIs it possible to select an order already delivered and installed, trace all the costs incurred from its design to final delivery to the customer, and identify exactly how much the company gained or lost on that sale?\n\nOn many occasions, we have found it significantly difficult to obtain this answer.\n\nCompanies usually know, with some degree of precision, the costs of materials and manufacturing. However, when we move on to the other stages of the process, particularly logistics, installation, technical support and rework, the information does not always have the same level of reliability.\n\n## The invisible cost of installation and rework\n\nFrom the perspective of operational management and profitability, the analysis of a custom furniture sale does not end when the product leaves the factory. It is also necessary to consider the costs associated with fulfilling the other obligations undertaken towards the customer.\n\nTo know the actual profitability of an order, it is necessary to identify all the costs and expenses involved in the operation, including:\n\n- Project development and technical hours;\n- Sales commissions and other selling expenses;\n- Raw materials, components and accessories;\n- Labour and industrial costs;\n- Material waste and losses;\n- Packaging, transport and logistics;\n- Assembly and installation hours;\n- Additional travel by the teams;\n- Measurement and design errors;\n- Replacement of parts and components;\n- Rework and corrections;\n- Technical support and warranties;\n- Taxes and financial expenses.\n\nEspecially in the case of installations, the initially estimated costs may be substantially lower than those actually incurred.\n\nAn installation planned for three days may take six or seven. An incorrectly produced part may require a new production order, additional transport and the return of the assembly team.\n\nWhen these costs are not properly allocated to the order that gave rise to them, the company loses the ability to identify where it is actually making or losing money.\n\nIn addition, it may continue to use the same mistaken assumptions when pricing subsequent sales, perpetuating its inefficiencies.\n\n## The false sense of prosperity created by cash\n\nAnother particular feature of this segment is the advance receipt of a substantial part, if not all, of the price agreed with the customer, long before the furniture is manufactured, delivered and installed.\n\nThis circumstance provides an apparently privileged way of financing operations. However, it may also represent one of the biggest traps in the business model.\n\nMoney received in advance does not necessarily mean revenue recognised in the accounts, let alone profit.\n\nTo the extent that they correspond to performance obligations not yet satisfied, the amounts paid in advance by customers represent, for accounting purposes, contract liabilities, subject to the applicable revenue recognition criteria.\n\nFinancial management needs to consider whether the available resources and the amounts still receivable will be sufficient to cover the costs and commitments needed to complete the respective orders.\n\nWhen this distinction is not understood, business owners may start to assess the organisation's performance by its available cash, rather than by its actual profitability.\n\nWhile sales grow and new funds flow into the till, any operating losses may remain hidden for months or even years.\n\n## When growth starts to finance losses\n\nA company that does not know the profitability of its orders may be systematically selling at a loss without realising the size of the problem.\n\nFunds from new contracts may end up being used to finance the completion of earlier orders, the payment of administrative expenses, bank commitments and other obligations.\n\nThis creates a growing dependence on new sales to honour commitments already undertaken.\n\nIn this scenario, sales growth, usually seen as an indicator of success, may contribute to worsening the organisation's economic and financial problems.\n\nWhen the market contracts, sales volume falls or consumers lose confidence, inflows of funds decrease, but the commitments previously undertaken remain.\n\nIt is at this point that imbalances accumulated over the years may become evident.\n\nA liquidity crisis may simply be the late manifestation of a profitability problem that had existed for a long time.\n\n## The need for accounting that is genuinely focused on management\n\nCompanies in this segment need a management information structure that goes beyond meeting legal and tax obligations.\n\nIn this context, monitoring each order as an individual profit unit, from the moment it is sold until the obligations towards the customer have been fulfilled, is an important management tool.\n\nAmong the control mechanisms we consider essential, we highlight:\n\n- Individual calculation of the costs and profitability of each order;\n- Comparison between budgeted and actual costs;\n- Control of manufacturing, assembly and installation hours;\n- Identification and measurement of rework costs;\n- Assessment of profitability by product, customer, salesperson, store and business unit;\n- Control of advances received from customers;\n- Measurement of the costs still needed to complete the order book;\n- Cash flow projection, considering the commitments undertaken and not only new sales;\n- Periodic review of pricing policies;\n- Reconciliation of management information with the accounting records.\n\nA particularly relevant piece of information, and one not always available to managers, is the relationship between the financial resources available, the amounts still receivable from customers and the costs needed to complete all orders in the book.\n\nConstant monitoring of this relationship contributes to a clearer view of the company's financial capacity to meet its commitments.\n\nStructuring these controls should take into account the particularities of each operation, with the support of specialised professionals.\n\n## A reflection for business owners in the sector\n\nThroughout our almost 50-year history advising companies from a wide range of segments, we have insisted that accounting should be a tool for management, risk prevention and the preservation of business assets.\n\nA well-established brand, excellent-quality products, sophisticated stores, an efficient sales team and a high volume of sales are important attributes, but they do not replace competent economic and financial management.\n\nBusiness owners need to know not only how much they sell, how much they receive and how much they have in their bank accounts, but, fundamentally, how much they actually earn on each operation carried out.\n\nThey also need to know whether the available resources and expected inflows will be sufficient to meet the commitments already undertaken, even in the event of a reduction in the volume of new sales.\n\nThe Kitchens case is an opportunity for a broader reflection among business owners in the custom furniture segment on the quality of the information they use to run their businesses.\n\nA company's sustainability cannot depend exclusively on its ability to keep selling and receiving payments in advance.\n\nSelling a lot does not mean making money. Having cash does not mean having profit. And growing without knowing your own profitability can be one of the fastest ways to jeopardise the continuity of a business.\n\nASSCONT – Assessoria Contábil e Auditoria\n\nAccounting, quality information and business advisory services supporting the sustainability of businesses.",
        categoria: "Business management",
      },
      'contratos-prestacao-servicos-simples-presumido': {
        titulo: "The importance of service agreements for companies under Simples Nacional and Presumed Profit",
        resumo: "Although companies that have opted for Simples Nacional or Presumed Profit do not, as a rule, use operating expenses as a direct deduction from the IRPJ and CSLL tax base...",
        texto: "Although companies that have opted for Simples Nacional or Presumed Profit do not, as a rule, use operating expenses as a direct deduction from the IRPJ and CSLL tax base, formalising service agreements is just as important under these tax regimes.\n\nIn these cases, the concern is not specifically the deductibility of expenses, but proving the legitimacy of transactions, keeping accounting records in order, determining the profits that may be distributed to partners and demonstrating the economic purpose of financial movements.\n\nAdopting a simplified tax regime does not exempt a company from demonstrating the actual existence and nature of its business transactions.\n\n## 1. Why formalise agreements under these tax regimes?\n\n### Proving the source and use of financial resources\n\nEvery financial movement of a legal entity must have an economic justification and an appropriate accounting classification.\n\nThe absence of agreements and of documentation proving the services rendered may give rise to questions about the true nature of the payments made, especially when they involve:\n\n- Companies belonging to the same economic group;\n- Legal entities set up by the partners themselves or their family members;\n- Recurring service providers;\n- Commissions and commercial intermediation;\n- Consulting and advisory services;\n- Administrative and business management services;\n- Outsourcing of activities and labour.\n\nThe Federal Revenue Service may question whether the payments actually correspond to the provision of services or whether they represent other transactions, such as disguised distribution of profits, remuneration of directors, asset transfers or payments without proven cause.\n\nWhether these situations are characterised as such will depend on the facts and on the legal requirements applicable to each case.\n\n## 2. Determining and distributing profits to partners\n\nThis is perhaps one of the most relevant aspects for companies under Simples Nacional and Presumed Profit.\n\nAlthough the taxation of the legal entity is predominantly linked to revenue or to presumed results, determining the accounting profit actually available for distribution to partners depends on the proper recognition of revenues, costs and expenses.\n\nThe lack of reliable documentation may undermine the reliability of the financial statements and, consequently, the support for the amounts distributed to partners.\n\nHaving cash available in a bank account does not necessarily mean having profits available for distribution.\n\nFurthermore, with the changes introduced by Lei nº 15.270/2025 to the taxation of profits and dividends, the quality of accounting records and the correct identification of the nature of payments become even more important, subject to the taxation rules and the specific features of each regime.\n\n## 3. Maintaining the economic purpose of transactions\n\nRegardless of the tax regime adopted, transactions between legal entities must represent genuine economic relationships.\n\nIt is not enough to set up a company, issue invoices and make bank transfers. There must be a genuine economic activity, consistent with the services contracted and the amounts involved.\n\nThe agreement should demonstrate:\n\n- The business reason for the engagement;\n- The need for the services;\n- The benefit expected by the client;\n- The provider's capacity to carry out the work;\n- The reasonableness of the agreed amounts;\n- The actual consideration for the amounts received.\n\nThis concern must be ongoing throughout the term of the agreement, and not only when the instrument is signed.\n\nFormalisation must reflect the economic reality of the transaction, not serve to create an appearance of legitimacy for a transaction that does not exist.\n\n## 4. Legal basis\n\nThe legislation sets different taxation criteria for each regime, but this does not remove the need for documentary evidence of business transactions.\n\nAmong the applicable legal and regulatory provisions, the following stand out:\n\n### Código Civil\n\n- Art. 104 — Requirements for the validity of legal transactions.\n- Art. 107 — Freedom of contractual form, except where specific legal requirements apply.\n- Art. 167 — Nullity of simulated legal transactions.\n- Arts. 421 e 422 — Social function of contracts and contractual good faith.\n- Arts. 593 a 609 — Rules on the provision of services governed by the Código Civil.\n- Art. 1.179 — Bookkeeping based on the corresponding documentation, except for the exceptions provided by law.\n\n### Lei Complementar nº 123/2006\n\n- Art. 14 — Rules on profits distributed by Simples Nacional companies and on their accounting support.\n\n### Lei nº 9.249/1995\n\n- Arts. 15 e 20 — Criteria for determining the presumed bases of IRPJ and CSLL.\n\n### Lei nº 9.430/1996\n\n- Art. 25 — Determination of Presumed Profit.\n- Art. 42 — Presumption of undeclared revenue in the case of bank deposits whose source is not proven, provided the legal requirements are met.\n\n### Lei nº 8.981/1995\n\n- Art. 61 — Taxation of payments without proven cause or to unidentified beneficiaries.\n\n### Código Tributário Nacional (CTN)\n\n- Art. 149, VII — Review of the tax assessment in proven cases of wilful misconduct, fraud or simulation.\n- Art. 195 — Right of the tax authorities to examine commercial and tax documents.\n\n### ITG 2000 (R1)\n\n- Requirements for bookkeeping and for the documentation supporting the records.\n\n## 5. Comparison between the tax regimes\n\nAlthough Simples Nacional, Presumed Profit and Actual Profit have different taxation criteria, the need to prove business transactions is common to all three regimes.\n\n### Direct deduction of expenses from the IRPJ and CSLL base\n\n- Simples Nacional: not allowed.\n- Presumed Profit: not allowed, as a rule.\n- Actual Profit: allowed, provided the legal requirements are met.\n\n### Aspects common to the three tax regimes\n\nRegardless of the regime adopted:\n\n- Proof that the services were actually rendered is necessary.\n- Demonstrating the economic purpose of transactions is recommended.\n- Proof of the accounting profits distributed is relevant.\n- There is a risk of questions about payments without proven cause.\n- There is a risk of the payments being requalified.\n- Formalising agreements is strongly recommended.\n- Keeping supporting documentation is necessary.\n\n## 6. ASSCONT's recommendations to its clients\n\nRegardless of the tax regime adopted, we recommend that all our clients establish an internal policy for formalising business relationships, covering the following measures:\n\n### 1. Formalising agreements\n\nFormalise in writing relevant or recurring service agreements, whether as provider or as client.\n\n### 2. Reviewing existing agreements\n\nReview current agreements, checking that they correspond to the reality of the transactions.\n\n### 3. Regularising business relationships\n\nRegularise business relationships that do not yet have contractual instruments, without falsifying earlier dates or facts.\n\n### 4. Clear description of services\n\nAvoid generic descriptions of services in agreements and invoices.\n\n### 5. Keeping evidence\n\nKeep evidence that the services were actually rendered, including reports, opinions, correspondence and other deliverables.\n\n### 6. Documentary and accounting consistency\n\nEnsure that agreements, invoices, payments and accounting records match.\n\n### 7. Attention to transactions between related companies\n\nPay special attention to transactions between companies with corporate, family or management ties.\n\n### 8. Economic justification for engagements\n\nDocument the economic justification for engagements involving significant amounts.\n\n### 9. Periodic review of contractual terms\n\nPeriodically review the economic and commercial terms of agreements.\n\n### 10. Preserving documentation\n\nPreserve all documentation for the periods required by law and for as long as there are administrative or judicial proceedings related to the transactions.\n\n## Conclusion\n\nSimples Nacional represents a simplification of taxation, not a simplification of business responsibilities. Likewise, Presumed Profit presumes the result for tax purposes, but it does not presume the legitimacy of the transactions carried out.\n\nAdopting these regimes should not be interpreted as permission to reduce internal controls, dispense with formal agreements or fail to prove the nature of financial movements.\n\nAlthough a written agreement is not a general legal requirement for every provision of services, we recommend adopting one, especially for recurring services, as a policy of corporate governance, legal certainty and tax risk prevention.\n\nIt is essential for business owners to understand that issuing an invoice, making a payment and paying the corresponding taxes does not end their responsibility for proving the legitimacy of the transaction.\n\nA company's tax compliance is not measured solely by the taxes it pays, but also by its ability to demonstrate the legality, transparency and economic substance of the transactions it carries out.\n\nASSCONT recommends that this practice be incorporated into the management routine of all its clients, regardless of their size, economic activity or tax regime.\n\nASSCONT Accounting, Auditing, Tax Consulting and Business Risk Management.",
        categoria: "Tax and corporate law",
      },
      'novo-pacote-fiscal-impactos-2027': {
        titulo: "New fiscal package: what may change for companies and the impacts for 2027",
        resumo: "A review of tax benefits, changes to Presumed Profit and restrictions on offsetting tax credits increase the need for planning and financial predictability.",
        texto: "ASSCONT | Business Information and Guidance 19 November 2026\n\nThe Brazilian tax environment is going through a period of significant change. While companies prepare for the gradual implementation of the Consumption Tax Reform, new fiscal adjustment proposals are moving forward in the National Congress, with possible impacts on the tax burden, operating costs and financial planning for 2027.\n\nOn 18 November 2026, according to the legislative information considered in this analysis, the Federal Senate completed its vote on Supplementary Bill No. 299/2026, which brings together measures aimed at increasing revenue, reviewing tax benefits and controlling public spending.\n\nIt is important to stress that the bill still has to be considered by the Chamber of Deputies and go through the remaining stages of the legislative process. The measures presented should therefore not be interpreted as definitively established tax obligations.\n\nFor the business sector, the main question goes beyond the possible changes to the legislation: it is understanding how different tax changes may simultaneously affect organisations’ profitability, competitiveness and capacity to invest.\n\n## 1. Presumed Profit: possible increase in taxation\n\nOne of the most significant proposals involves raising the presumption percentages used to calculate Corporate Income Tax (IRPJ) and the Social Contribution on Net Profit (CSLL) for companies with annual revenue above BRL 5 million.\n\nUnder the Presumed Profit regime, these taxes are calculated by applying percentages to revenue, according to the company’s activity, rather than directly to the profit actually earned.\n\nUnder the 2026 rules considered in the proposal, there is already a 10% increase on the presumption percentages applicable to the portion of revenue that exceeds the established threshold. The new text provides for raising this increase to 20%.\n\nFor certain service providers subject to the 32% presumption percentage, this would mean a rise from 35.2% to 38.4% on the excess portion, if the proposal is approved as presented.\n\nThe main impact lies in the possibility of higher taxation without a proportional increase in the company’s actual profit.\n\nThis scenario deserves particular attention from organisations that operate on tight margins or have more complex cost structures.\n\nIt also reinforces the importance of periodic assessments of whether the tax regime remains suitable, especially when comparing Presumed Profit and Actual Profit, taking into account the specific features of each operation.\n\n## 2. Reduction of tax benefits: possible effects on costs and competitiveness\n\nAnother relevant point is the proposal to increase the across-the-board cut in certain federal tax benefits from 10% to 20%, subject to the exceptions set out in the legislative text.\n\nTax incentives can be important components of the financial structure of companies operating in specific sectors or using special tax regimes.\n\nA possible reduction of these advantages may change cost projections, operating margins and investment decisions.\n\nFor business management, the challenge is to understand to what extent the benefits considered in current planning will remain available and what the economic effects of possible changes would be.\n\nThe analysis of tax incentives needs to be integrated into the organisation’s financial planning and long-term strategy.\n\n## 3. Offsetting of tax credits: attention to cash flow\n\nThe package also includes mechanisms that may establish temporary limits on certain offsets of federal taxes.\n\nTax offsetting allows, under the conditions provided by law, recognised credits to be used to settle tax liabilities.\n\nAny restrictions on this mechanism do not necessarily mean higher tax rates, but they may change companies’ available funds.\n\nThis is because amounts that would be used to offset tax obligations may, depending on the rules approved, require cash outlays in certain periods.\n\nFor companies with more complex operations, the effects on working capital and on the predictability of payments may be significant.\n\nIn this context, managing tax credits and monitoring legislative changes become even more important in organising cash flow.\n\n## 4. Personal Income Tax: what needs to be distinguished?\n\nFiscal adjustment proposals also call for attention to the difference between the taxation of companies and the taxation of individuals’ income.\n\nThe bill under analysis does not, in itself, establish a new general Personal Income Tax (IRPF) table, nor does it represent a general increase in the tax levied on salaries.\n\nHowever, other legislative initiatives may affect the taxation of personal income and the financial relationships between companies and their partners.\n\nFor this reason, it is important that business analyses consider all the legislative changes together, without confusing separate proposals or anticipating effects that still depend on approval.\n\n## 5. Tax Reform and fiscal adjustment: simultaneous challenges for 2027\n\nOne of the most relevant aspects of the current scenario is the overlap of tax changes.\n\nOn the one hand, companies are moving ahead with preparations for the Consumption Tax Reform, which involves adapting processes, systems, contracts and tax routines.\n\nOn the other, new fiscal adjustment proposals may change the taxation of results, the use of benefits and the management of tax credits.\n\nThese changes should not be analysed in isolation.\n\nA tax change can affect pricing. A review of incentives can change operating margins. Restrictions on offsetting credits can put pressure on cash flow.\n\nWhen these effects occur at the same time, the complexity of business planning increases.\n\nThe challenge for 2027 will be to turn regulatory changes into understandable financial scenarios, enabling safer and better-grounded decisions.\n\nTo achieve this, integration between accounting, controllership, financial management and strategic planning will be especially relevant.\n\n## 6. Business planning: which aspects deserve attention?\n\nIn view of the proposals under discussion, some points become more relevant in organisations’ tax and financial assessments:\n\n- Tax planning: periodic analysis of whether the tax regime suits the company’s structure of revenue, costs and results.\n- 2027 budget: preparing projections that consider different tax scenarios and their possible effects on profitability.\n- Pricing: assessing the impact of tax changes on costs, margins and competitive positioning.\n- Tax benefits: monitoring the incentives used and identifying possible exposure to legislative changes.\n- Cash flow: analysing the effects of possible restrictions on the use of tax credits and working capital needs.\n- Commercial contracts: specialised assessment of contractual provisions that may be affected by significant changes in taxation.\n\nThese aspects should be examined in light of the legislation in force, the characteristics of each company and the progress of the proposals in the National Congress, with the support of specialised professionals.\n\nMore than anticipating obligations, the goal is to increase the ability to understand risks and build decision scenarios.\n\n## 7. Fiscal balance and its effects on the business environment\n\nThe debate on fiscal adjustment involves the need to balance public accounts while preserving conditions that favour investment, productivity and economic growth.\n\nFor the productive sector, successive tax changes may pose additional challenges, especially when they coincide with a structural reform of the consumption tax system.\n\nPredictable rules are an important element for medium- and long-term business decisions.\n\nFor this reason, following legislative developments should not be merely a compliance activity, but also part of organisations’ strategic analysis.\n\nCompanies that understand the possible economic effects of the changes are better prepared to assess risks, preserve their operational efficiency and support their decisions.\n\n## Final remarks | ASSCONT’s view\n\nThe 2027 tax scenario will require more from companies than knowledge of new rules. They will need to understand how different changes may relate to one another and influence business results.\n\nAt ASSCONT, we believe that accounting should go beyond meeting legal obligations. Its strategic contribution lies in its ability to organise information, interpret scenarios and provide certainty for business decisions.\n\nIn an environment of regulatory change, technical rigour, planning and an integrated view become essential to the sustainability of organisations.\n\nASSCONT follows the progress of legislative proposals and stresses the importance of specialised assessments that take into account the tax, financial and operational specifics of each company.\n\nASSCONT | Accounting intelligence that supports sound decisions.\n\nEditorial note: this article presents an informative analysis of legislative proposals under discussion, based on the scenario described on 19 November 2026. The measures mentioned depend on the completion of the legislative process and may change. The content does not replace an individual tax or legal assessment.",
        categoria: "Tax and corporate law",
      },
      'holdings-seguranca-juridica-propostas-tributarias': {
        titulo: "Asset and business holding companies: the risks of legal uncertainty in light of new tax proposals",
        resumo: "The debate on the taxation of dividends revives a fundamental question: how can abusive practices be combated without compromising legitimate structures for organising assets and businesses?",
        texto: "ASSCONT | Business Information and Guidance 19 November 2026\n\nUsing holding companies as a tool for corporate organisation, asset management, succession planning and investment management is a legitimate practice, widely adopted in Brazil and in other countries.\n\nThese structures play an important role in corporate governance, in the continuity of family businesses and in the management of shareholdings and investments.\n\nHowever, recent legislative proposals on the taxation of profits and dividends widen a discussion that deserves attention: the risk that duly incorporated structures may be challenged on the basis of overly broad interpretations of tax planning and abuse of rights.\n\nBill No. 5,854/2026, submitted to the Chamber of Deputies on 13 November 2026, proposes changes to the taxation of dividends and restrictions on the use of mechanisms that interpose legal entities to reduce or avoid Income Tax.\n\nAccording to the legislative information considered in this analysis, the proposal is not yet law and, on 19 November, a request was filed for its withdrawal.\n\nEven so, the content of the proposal highlights an issue that matters to business owners, investors and families who use holding companies: the importance of preserving objective criteria and legal certainty in the interpretation of corporate structures.\n\n## 1. What is under discussion in the taxation of holding companies?\n\nThe bill proposes taxing profits and dividends distributed to individuals at a rate of 15%, regardless of the amount received.\n\nOn the other hand, it preserves, in principle, the non-taxation of profit distributions between legal entities domiciled in Brazil.\n\nThe concern arises from the proviso intended to prevent the use of corporate structures whose purpose is to artificially avoid taxation of the ultimate beneficiaries.\n\nCombating tax evasion, fraud and sham transactions is necessary for the integrity of the tax system.\n\nHowever, there is a fundamental distinction between a structure set up to serve legitimate business purposes and an artificial transaction designed to conceal income or disguise taxable events.\n\nThe existence of a holding company should not, on its own, be interpreted as a sign of tax irregularity.\n\nA corporate structure may serve different economic, asset and succession objectives, including when its organisation also provides tax efficiency within legal limits.\n\nThe challenge lies in establishing criteria clear enough to distinguish legitimate planning from genuinely abusive practices.\n\n## 2. The risk of subjective interpretations and their effects on legal certainty\n\nOne of the challenges of the Brazilian tax environment is the need for predictability in how rules are applied.\n\nWhen legislation uses broad concepts without properly defining the criteria for applying them, disputes may arise between taxpayers and tax authorities.\n\nIn the context of holding companies, this concern becomes more relevant because a single structure may combine different legitimate purposes, such as:\n\n- Centralising shareholdings and investments.\n- Organising family succession and business continuity.\n- Separating operating activities from asset management.\n- Establishing governance rules and rules for the relationship between partners.\n- Managing real estate, financial investments and other assets.\n- Reinvesting results received from subsidiaries.\n\nThese purposes do not cease to be legitimate simply because the structure may also offer tax advantages provided for by law.\n\nTax efficiency, when achieved by legally permitted means, does not in itself constitute an irregularity.\n\nOn the other hand, the formal regularity of a company does not remove the need to examine the economic substance of its transactions and compliance with legal requirements.\n\nLegal certainty depends on clear rules, objective criteria and analyses grounded in the specific circumstances of each transaction.\n\nThis balance is essential to preserve both the legitimate work of the tax authorities and the rights of taxpayers.\n\n## 3. Tax inspection: the importance of objective criteria\n\nAnother relevant aspect of the debate concerns the limits of tax authorities’ action regarding duly incorporated corporate structures.\n\nTaxpayers have the right to organise their activities and assets within the alternatives permitted by law.\n\nAt the same time, tax authorities have the power to examine transactions and challenge situations where there are legal grounds and concrete evidence of irregularities.\n\nThe central point is the need for proper grounds.\n\nAny disregard of corporate acts or structures must observe the applicable legal requirements, the facts actually demonstrated and the guarantees of due process.\n\nIt would not be appropriate to presume abuse solely because a given business organisation produces more favourable tax effects.\n\nLikewise, the analysis of a holding company cannot be limited to its formal incorporation while disregarding how its activities are actually carried out.\n\nFor business owners and investors, the predictability of these interpretations is especially important.\n\nAsset and corporate structures often involve long-term decisions, such as family succession, reorganisation of shareholdings, investments and the preservation of assets.\n\nThe possibility of unpredictable interpretations may increase the perception of risk and make it harder to plan these transactions.\n\nThe stability of tax rules is an essential component of the confidence that long-term business decisions require.\n\n## 4. Governance and documentation: relevant aspects for the security of holding companies\n\nIn view of the legislative discussions, attention should not be focused on hasty changes to legitimate corporate structures.\n\nThe most important aspect is to understand the legal, economic, accounting and asset consistency of these organisations.\n\nIn this context, some elements deserve attention in specialised assessments.\n\n## Economic and asset purpose\n\nSetting up a holding company may be related to investment management, corporate organisation, family succession or business continuity.\n\nClarity about these purposes helps demonstrate consistency between the structure adopted and its objectives.\n\n## Corporate regularity\n\nArticles of association, minutes, resolutions, registrations and other corporate documents are important elements to show that the organisation exists and actually operates.\n\n## Asset separation\n\nThe distinction between the company’s resources and its partners’ personal assets is a fundamental aspect of governance.\n\nProper accounting and financial organisation contributes to the transparency of transactions and the consistency of records.\n\n## Distribution of profits\n\nDistributions made between companies or to partners involve legal, accounting and corporate requirements that must be considered according to the nature of each transaction.\n\n## Related-party transactions\n\nLoans, advances, payment of expenses and other transactions between companies and partners may require specific attention as to their nature, documentation and tax treatment.\n\n## Periodic review of the structure\n\nChanges in legislation and in business or family objectives may make a specialised assessment of the corporate organisation necessary.\n\nThese elements are not an automatic guarantee against tax challenges, but they form part of a more transparent and consistent governance structure.\n\n## 5. The importance of holding companies for business continuity\n\nHolding companies perform functions that go beyond the tax dimension.\n\nIn family businesses, for example, they can help organise succession and establish rules for management and shareholding.\n\nIn business groups, they can make it easier to centralise investments, organise shareholdings and define responsibilities among different companies.\n\nIn asset management, they can be part of asset management strategies and long-term planning.\n\nThese uses show that the discussion about holding companies should not be reduced to the possibility of tax savings.\n\nCorporate organisation is also an instrument of governance, continuity and business predictability.\n\nFor this reason, legislative changes affecting these structures need to consider their effects on the security of investments and the stability of business relationships.\n\n## 6. Freedom of business organisation and combating tax abuse\n\nImproving tax legislation and combating abusive practices are objectives compatible with preserving the freedom of business organisation.\n\nThis is not about removing tax inspection or preventing irregular transactions from being challenged.\n\nIt is about ensuring that such challenges are based on legal, objective and verifiable criteria.\n\nThe pursuit of greater revenue and tax fairness must be accompanied by mechanisms that preserve the predictability of rules and respect for taxpayers’ rights.\n\nFor companies, investors and families, legal stability is an important element in defining asset strategies and long-term decisions.\n\nCombating tax abuse must not turn into a general presumption of irregularity. Likewise, legitimate tax planning cannot automatically be confused with tax evasion.\n\nThe balance between efficient tax inspection and legal certainty is fundamental to a business environment that encourages investment, governance and economic development.\n\n## Final remarks | ASSCONT’s view\n\nThe debate on the taxation of dividends and the use of holding companies reinforces the importance of corporate structures grounded in legitimate objectives, supported by governance, transparency and accounting consistency.\n\nAt ASSCONT, we believe that asset and business organisation should be analysed in an integrated way, considering its economic, corporate, accounting and tax aspects.\n\nThe existence of new legislative proposals does not, in itself, mean that duly incorporated structures should be abandoned or changed.\n\nAbove all, the scenario reinforces the relevance of specialised monitoring and periodic assessment of the conditions under which these organisations operate.\n\nASSCONT follows the progress of the legislative discussions, recognising the importance of clear rules, legal certainty and respect for taxpayers’ rights.\n\nIn an environment of constant change, predictable rules and the quality of accounting information remain fundamental to protecting business continuity and supporting long-term decisions.\n\nASSCONT | Accounting intelligence that supports sound decisions.\n\nTechnical note: this article addresses discussions related to Bill No. 5,854/2026, submitted on 13 November 2026, according to the information considered in preparing the content. The proposal should not be interpreted as legislation in force. The considerations on risks of interpretation and inspection are preventive in nature and do not state that the Federal Revenue Service is already adopting such procedures as a result of this bill. The content is informative and does not replace specialised legal, corporate or tax analysis.",
        categoria: "Tax and corporate law",
      },
      'fim-da-escala-6x1-o-que-as-empresas-precisam-fazer-agora': {
        titulo: "The end of the 6-on, 1-off work schedule: what companies need to do now",
        resumo: "The changes to Brazil’s working hours require decisions about operations, costs, customer service and people management. Businesses should turn the new rules into an adaptation plan that protects employees’ rights and keeps their operations running.",
        texto: "In an interim ruling on 12 November, Justice Flávio Dino of Brazil’s Federal Supreme Court (STF) upheld the transition timetable established by Constitutional Amendment 141/2026. From 16 December 2026, the maximum working week will fall to 42 hours, with two paid weekly rest days and no reduction in pay. The ruling takes immediate effect and remains subject to review by the full Court.\n\nThe next stage reduces the maximum to 40 hours per week on 16 December 2027. Companies therefore need to plan for both phases.\n\n## The first task is to redesign work schedules\n\nRetail, manufacturing and service businesses must identify how many people they need at each time, which roles require cover during rest days and when demand peaks.\n\nTwo rest days per employee do not mean that a business must close two days a week. Continued operations will depend on team scheduling and the rules applicable to each activity.\n\nWhere no collective bargaining agreement is concluded by 15 December 2026, the ruling allows the transitional 42-hour week to be spread over five days of up to 8 hours and 24 minutes each, without overtime premiums on those additional 24 minutes, until 15 December 2027. This authorisation must be applied within the conditions of the ruling.\n\n## Collective bargaining becomes more important\n\nThe justice allowed collective agreements to define how rest days are distributed and compensated, while fully preserving the two rest days. He also set a 90-day period starting on 16 December for any negotiated review of existing contractual concessions. That period does not postpone the new rights or authorise unilateral changes to those concessions.\n\nWe therefore recommend identifying the collective agreements that apply to each employee category now and determining which matters require discussion with unions and employment law advisers.\n\n## The financial impact needs to be calculated\n\nMaintaining salaries while reducing available working hours requires a review of operating costs. The impact will vary: some businesses can reorganise schedules and processes, while others may need more staff to maintain coverage.\n\nBudgets should account for possible recruitment, training, overtime, benefits and replacement cover. The analysis should also include service contracts that depend on fixed posts or extended operating hours. Any renegotiations should be supported by demonstrable costs and the terms of the relevant contracts.\n\n## Steps we recommend to clients\n\n- Map employees, working hours and schedules by location and employee category.\n- Simulate operational coverage under both the 42-hour and 40-hour stages.\n- Review collective agreements, compensatory arrangements and time banks.\n- Prepare adjustments to time and attendance systems.\n- Budget for the transition and assess affected contracts.\n- Communicate changes to teams once the applicable model has been defined.\n\nShorter working hours are also an opportunity to remove duplicated work, improve processes and allocate responsibilities more effectively. These gains must not come at the cost of additional pressure on employees.\n\nAsscont is available to support clients in assessing work schedules, modelling costs and adjusting payroll and personnel administration procedures, alongside each company’s employment law advisers.\n\nPreparing for the transition now will help businesses organise people, obligations and resources with greater confidence.\n\nUpdate — 17 November 2026: the cases concerning the transition have been moved towards a final judgment by Brazil’s Supreme Court. The interim measures of 12 November remain in force; no date has yet been set for the final ruling.\n\nImplementation must reflect each company’s circumstances, the applicable collective agreements and further developments in the Court proceedings.\n\n[Source: Federal Supreme Court — ruling of 12 November 2026.](https://noticias.stf.jus.br/postsnoticias/stf-mantem-regra-de-transicao-para-implementacao-da-jornada-5x2)\n\n[Court proceedings update — 17 November 2026.](https://www.gazetadopovo.com.br/republica/dino-fixa-prazos-para-manifestacoes-e-prepara-julgamento-definitivo-sobre-fim-da-escala-6x1/)",
        categoria: "Labour",
      },
      'pro-labore-distribuicao-lucros-seguranca-socios': {
        titulo: "Pró-labore and profit distributions: proper separation protects companies and their owners",
        resumo: "Understand why remuneration for owners’ work differs from profit distributions and how accurate accounting and corporate records help protect the business.",
        texto: "In many companies, one person holds two roles: they are a shareholder or partner in the business and also take part in its management or operations. Although these roles are held by the same person, the payments received in each capacity have different legal and accounting characteristics and must be properly identified.\n\nAs an owner, that person shares in the company's results and bears business risks. For work performed, they receive remuneration. This distinction should be reflected in documents, accounting records, and payment procedures.\n\n**Profit distributions** arise from ownership interests and depend on the existence of duly determined, distributable profits, as well as compliance with corporate rules.\n\n**Pró-labore**, by contrast, is remuneration for work performed in the company, whether in management, leadership, or professional activities.\n\nA working owner may receive both. The essential safeguard is to document the basis for each payment.\n\n## Why does this distinction matter?\n\nIn Decision No. 2201-010.366 of March 2023, Brazil's Administrative Council of Tax Appeals (CARF) upheld the assessment of social security contributions on amounts classified as profit distributions by a medical services company.\n\nFactors considered included payments linked to individual services, advances without sufficient accounting determination of profits, and the absence of a reliable separation between remuneration and profit.\n\nThrough Cosit Tax Ruling No. 120/2016, the Brazilian Federal Revenue Service also emphasized, for professional-services civil partnerships, the obligation to distinguish compensation for work from amounts corresponding to profits.\n\nThese interpretations reinforce an important principle: **the label assigned to a payment must match its actual nature.**\n\nAn accounting entry or bank transfer described as “profits” does not replace evidence of the underlying result and the origin of the withdrawal.\n\n## How should payments to owners be organized?\n\nOrganizing withdrawals requires clear criteria, appropriate documentation, and consistent accounting records.\n\nThe main points deserving attention include:\n\n## 1. Define each owner's role\n\nDistinguish those who participate only as investors from those who also manage or work directly in the business.\n\n## 2. Formalize remuneration for work\n\nCompensation should follow criteria consistent with the duties performed, together with the applicable records and statutory contributions.\n\n## 3. Determine profits before distributing them\n\nAccounting records must be up to date, supported by financial statements that substantiate the amounts distributed, including any advances.\n\n## 4. Document corporate decisions\n\nThe allocation of profits must comply with the company's governing documents and the approvals required.\n\n## 5. Record withdrawals separately\n\nAccounting records and supporting documents must make it possible to distinguish pró-labore, profit distributions, and other transactions involving owners.\n\n## Why remuneration criteria should be reviewed\n\nAs a management measure, the amount of pró-labore deserves review when an owner's responsibilities change.\n\nSetting merely nominal compensation without considering the work actually performed and other withdrawals can leave important questions unanswered.\n\nLikewise, the status of an owner who only invests in the business without providing services must be clearly documented.\n\nThis separation goes beyond accounting classification: it provides a more accurate view of the company's financial and ownership structure.\n\n## Accounting transparency and sound decisions\n\nProperly distinguishing pró-labore from profit distributions improves management transparency, the quality of accounting information, and confidence in business decisions.\n\nIt also helps identify the cost of owners' work and assess the company's results more accurately.\n\n**A well-documented withdrawal structure strengthens corporate governance and helps reduce tax and social security risks.**\n\nAsscont can help review withdrawal arrangements, organize accounting records, and assess the necessary supporting documents, taking into account each company's characteristics and applicable law.\n\nAsscont — accounting excellence for confident decisions and lasting relationships.",
        categoria: "Tax and corporate law",
      },
      'nr-1-suspensao-sancoes-stf': {
        titulo: 'NR-1: Supreme Court temporarily suspends penalties, with guidance for companies',
        resumo:
          'Brazil’s Federal Supreme Court has temporarily suspended certain penalties linked to the psychosocial risk factors of NR-1. The standard itself, however, remains in force.',
        texto:
          'Information updated on 11 November 2026.\n\nDear clients,\n\nAsscont wishes to inform you that Brazil’s Federal Supreme Court (STF) has ordered the temporary suspension of certain penalties relating to the assessment of psychosocial risk factors in the workplace, as set out in Regulatory Standard No. 1 (NR-1).\n\nThe decision comes amid questions about the clarity of the criteria for assessing these risks and for holding companies accountable.\n\nIt is important to stress that the measure does not suspend NR-1 in its entirety, nor does it remove any of the other obligations relating to occupational health and safety.\n\n## 1. What did the Supreme Court decide?\n\nAccording to the information presented in Claim of Non-Compliance with a Fundamental Precept (ADPF) No. 1,316, the suspension was first ordered on 25 June 2026 for a period of 90 days and was later confirmed by the full bench of the STF.\n\nOn 24 September 2026, the measure was extended for a further 90 days, allowing technical discussions aimed at establishing more objective criteria for applying the rules to continue.\n\nThe suspension covers infringement notices, fines, punitive notifications and other coercive measures based on items 1.5.3.1.4, 1.5.3.2.1, 1.5.4.4.2.1, 1.5.4.4.2.2 and 1.5.4.4.5.3 of NR-1, solely as regards work-related psychosocial risk factors.\n\nIn October 2026, the STF also authorised the Office of the Attorney General (AGU) to take part in the technical discussions and suspended the proceedings for 60 days, keeping in place, during that period, the effects of the interim decision on the penalties in question.\n\nPlease note: the suspension has a specific scope and does not amount to a general waiver of companies’ responsibilities regarding Occupational Health and Safety (OHS).\n\n## 2. What precautions should companies maintain?\n\nEven with the temporary suspension of these penalties, the general guidelines on preventing harm to and protecting the health of workers remain relevant.\n\nIn this context, organisations are advised — with the support of professionals specialised in Occupational Health and Safety (OHS) and the involvement of their Human Resources and Administration teams — to keep the following aspects in mind:\n\n- Assessment of working conditions: analysis of factors such as workload, working hours, management practices, harassment and other conditions that may compromise workers’ health and well-being.\n- Review of risk management tools: checking whether the Preliminary Ergonomic Assessment (AEP), the inventory of occupational risks and the action plan of the Risk Management Programme (PGR) need updating, taking into account the requirements and any exemptions applicable to each organisation.\n- Continuity of preventive measures: maintaining prevention and corrective actions, with clearly assigned responsibilities, monitoring of deadlines and documentation of the steps taken.\n- Participation and monitoring: involving workers in the assessment of working conditions and monitoring the effectiveness of the measures implemented.\n\nThese practices support more structured preventive management, helping to organise internal processes and reduce exposure to labour and operational risks.\n\n## 3. What to do in the event of an inspection or infringement notice?\n\nIf a company receives a notification or infringement notice relating to psychosocial risk factors, the situation should be analysed by the company’s legal advisers together with the professionals responsible for OHS.\n\nThis assessment should consider the basis of the requirement, whether it falls within the scope of the STF decision and the applicable administrative deadlines.\n\nThe suspension of certain penalties does not mean that all notifications or requirements relating to NR-1 are automatically set aside.\n\nEach situation therefore calls for individual analysis, especially regarding the obligations that remain in force.\n\n## 4. What does this scenario mean for companies?\n\nThe suspension period is an opportunity for organisations to review their internal processes, improve their documentation and strengthen their prevention practices.\n\nBeyond following the legal developments, it is important to understand that occupational risk management is part of a broader framework of governance, regulatory compliance and corporate responsibility.\n\nAs the technical discussions progress, they may bring clarity on the criteria for assessing and inspecting psychosocial risk factors.\n\nUntil a decision is reached, keeping up with regulatory and judicial updates, together with the support of specialised professionals, remains essential to acting safely and consistently.\n\n## Asscont’s guidance\n\nAsscont stresses the importance of following the developments of the STF decision and of maintaining a preventive, organised approach aligned with the applicable legal obligations.\n\nOur team remains available to clarify the possible labour implications and to help coordinate with the professionals responsible for the necessary technical assessments and adjustments.\n\nKind regards,\n\nAsscont Assessoria Contábil e Auditoria',
        categoria: 'Labour',
      },
      '2026-previsibilidade': {
        titulo: '2026 will demand more than growth. It will demand predictability.',
        resumo:
          'The business environment projected for the next cycle points to a scenario of strategic caution.',
        texto:
          'The business environment projected for the next cycle points to a scenario of strategic caution. The consolidation of the Brazilian tax reform, the behaviour of public accounts and the political context all reinforce the importance of structured decisions grounded in reliable data.',
        categoria: 'Business management',
      },
      'stf-distribuicao-lucros-dividendos': {
        titulo:
          'Supreme Court ruling reinforces legal certainty and guides corporate planning.',
        resumo:
          'The ruling extends the deadline tied to approving the distribution of profits and dividends for the 2025 financial year.',
        texto:
          'Brazil\u2019s Federal Supreme Court (STF) has extended to 31 January 2026 the deadline for approving the distribution of profits and dividends relating to the 2025 financial year — a condition set out in Law No. 15,270/2025 for maintaining the income tax exemption.',
        categoria: 'Tax and corporate law',
      },
      'departamento-pessoal-estrategico': {
        titulo:
          'Strategic Payroll and HR: the quiet pillar behind security, growth and trust in companies',
        resumo:
          'Payroll and HR go far beyond the operational routines of hiring, terminations, payroll and time tracking.',
        texto:
          'The payroll and HR department is fundamental to how a company runs. Although it is often associated only with operational routines — hiring, terminations, payroll and time tracking — its role goes well beyond those activities.',
        categoria: 'Payroll and HR',
      },
    },
  },
  legal: {
    sumario: 'Document index',
    kicker: 'Legal information',
    termosTitulo: 'Terms of Use',
    privacidadeTitulo: 'Privacy Policy',
    atualizadoEm: 'Last updated',
    verTermos: 'View the Terms of Use',
    verPrivacidade: 'View the Privacy Policy',
    somentePortugues:
      'This document is available in Portuguese only. The Portuguese version is the binding one. If you need help understanding it, please get in touch.',
  },

  erro404: {
    kicker: 'Error 404',
    titulo: 'Page not found',
    descricao:
      'The address you opened does not exist on this site. It may have been mistyped, or the content may have moved.',
    voltar: 'Go to the home page',
    sugestoes: 'You may be looking for:',
  },
};

export default en;
