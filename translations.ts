import { SectionId } from './types';

export const initialTranslations = {
  nl: {
    nav: {
      home: 'Home',
      traffic: 'TGT Diensten – Verkeer',
      cleaning: 'TGT Diensten – Schoonmaak',
      contact: 'Contact',
    },
    images: {
      homeHero: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=1600&auto=format&fit=crop',
      trafficCard: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop',
      cleaningCard: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop',
      trafficHero: 'https://images.unsplash.com/photo-1621905251189-fc015acafd31?q=80&w=1600&auto=format&fit=crop',
      cleaningHero: 'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop',
      trafficGallery: [
        'https://images.unsplash.com/photo-1584279471375-359ae9767290?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1552063989-563b0a708eb1?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1455459182396-ae46100617cb?q=80&w=800&auto=format&fit=crop'
      ],
      cleaningGallery: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1527697361188-7880b5b9a61e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=800&auto=format&fit=crop'
      ]
    },
    home: {
      tag: 'Professionele Dienstverlening',
      title: 'TGT Diensten',
      subtitle: 'Verkeer & Schoonmaak onder één organisatie',
      description1: 'TGT Diensten is een professioneel en veelzijdig dienstverlenend bedrijf, actief in heel Nederland. Wij leveren betrouwbare en kwalitatieve diensten op het gebied van verkeersmanagement en professionele schoonmaak.',
      description2: 'Dankzij onze duidelijke structuur, flexibele inzetbaarheid en professionele aanpak ontzorgen wij onze opdrachtgevers volledig, zowel bij tijdelijke projecten als bij langdurige samenwerkingen.',
      ctaPrimary: 'Neem contact op',
      ctaSecondary: 'Vraag een offerte aan'
    },
    divisions: {
      traffic: {
        title: 'TGT Diensten – Verkeer',
        desc: 'Specialist in verkeersmanagement en verkeersveiligheid. Wij verzorgen gecertificeerde verkeersregelaars, tijdelijke verkeersmaatregelen, verkeersplannen (CROW 96b) en 24/7 nood- en spoedinzet.',
        link: 'Bekijk diensten'
      },
      cleaning: {
        title: 'TGT Diensten – Schoonmaak',
        desc: 'Professionele schoonmaakdiensten voor bedrijven, instellingen en bouwprojecten. Met vaste teams, duidelijke afspraken en constante kwaliteitscontrole zorgen wij voor schone en representatieve omgevingen.',
        link: 'Bekijk diensten'
      }
    },
    values: {
      title: 'Onze Kernwaarden',
      labels: ["Veiligheid", "Betrouwbaarheid", "Professionaliteit", "Flexibiliteit", "Kwaliteit"]
    },
    method: {
      title: 'Werkwijze',
      subtitle: 'Onze gestructureerde aanpak voor elk project.',
      steps: [
        { title: "Inventarisatie", desc: "Analyse van de situatie, wensen en eisen van de opdrachtgever." },
        { title: "Voorbereiding", desc: "Opstellen van een plan van aanpak en duidelijke afspraken." },
        { title: "Uitvoering", desc: "Professionele uitvoering door ervaren en vaste teams." },
        { title: "Evaluatie", desc: "Controle, evaluatie en kwaliteitsbewaking." },
      ]
    },
    rates: {
      title: 'Tarieven',
      traffic: {
        title: 'Verkeer (indicatief)',
        price: 'Op basis van maatwerk',
        sub: 'Voor verkeersdiensten werken wij uitsluitend op basis van maatwerk en offerte.'
      },
      cleaning: {
        title: 'Schoonmaak (indicatief)',
        items: [
          { l: "Kantoorschoonmaak", p: "Op aanvraag" },
          { l: "Bedrijfsschoonmaak", p: "Op aanvraag" },
          { l: "Bouw- en opleveringsschoonmaak", p: "Op aanvraag" },
          { l: "VvE-schoonmaak", p: "Op aanvraag" },
          { l: "Glasbewassing", p: "Op aanvraag" },
        ]
      },
      disclaimer: 'Alle tarieven worden uitsluitend verstrekt via een offerte. De offerte is altijd leidend.'
    },
    trafficPage: {
      heroTitle: 'TGT Diensten – Verkeer',
      heroDesc: 'TGT Diensten – Verkeer is gespecialiseerd in het regelen, begeleiden en beheren van verkeersstromen bij infrastructurele werkzaamheden, evenementen en tijdelijke verkeerssituaties. Wij werken met gecertificeerde verkeersregelaars en conform de geldende wet- en regelgeving, waaronder de CROW-richtlijnen (CROW 96b). Onze focus ligt op veiligheid, efficiëntie en duidelijke communicatie op locatie.',
      servicesTitle: 'Diensten – Verkeer',
      services: [
        { title: 'Gecertificeerde verkeersregelaars', desc: 'Professioneel opgeleide en gecertificeerde verkeersregelaars voor diverse verkeerssituaties.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Tijdelijke verkeersmaatregelen (TVM)', desc: 'Plaatsing, onderhoud en verwijdering van tijdelijke verkeersmaatregelen en bebording.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Verkeersplannen (CROW 96b)', desc: 'Opstellen van duidelijke en goedgekeurde verkeersplannen conform de geldende richtlijnen.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Verkeersbegeleiding bij evenementen', desc: 'Veilige en overzichtelijke verkeersafwikkeling bij evenementen en openbare bijeenkomsten.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Parkeer- en publieksbegeleiding', desc: 'Structuur en doorstroming van verkeer en bezoekersstromen op locatie.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Nood- en spoedinzet (24/7)', desc: 'Snelle inzet bij calamiteiten en onverwachte verkeerssituaties.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' }
      ],
      complianceTitle: 'Compliance & Wetgeving',
      complianceText: '"TGT Diensten – Verkeer werkt volledig conform alle relevante wet- en regelgeving, waaronder CROW 96b, richtlijnen voor verkeersregelaars, en gemeentelijke en lokale voorschriften. Veiligheid en naleving staan altijd centraal."',
      galleryTitle: 'Werk in de Praktijk',
      targetsTitle: 'Doelgroepen – Verkeer',
      targets: ['Aannemers en infrabedrijven', 'Gemeenten', 'Evenementenorganisaties', 'Projectontwikkelaars']
    },
    cleaningPage: {
      heroTitle: 'TGT Diensten – Schoonmaak',
      heroDesc: 'TGT Diensten – Schoonmaak levert professionele en betrouwbare schoonmaakdiensten aan bedrijven, instellingen en bouwprojecten in heel Nederland. Wij zorgen voor schone, hygiënische en representatieve omgevingen, volledig afgestemd op de wensen en eisen van onze opdrachtgevers.',
      servicesTitle: 'Diensten – Schoonmaak',
      services: [
        { title: 'Kantoorschoonmaak', desc: 'Structurele schoonmaak van kantoren en werkplekken.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Bedrijfsschoonmaak', desc: 'Schoonmaak van bedrijfspanden, logistieke ruimtes en faciliteiten.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Bouw- en opleveringsschoonmaak', desc: 'Grondige reiniging na bouw- en renovatiewerkzaamheden.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'VvE-schoonmaak', desc: 'Schoonmaak van algemene ruimtes in wooncomplexen.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Glasbewassing', desc: 'Professionele reiniging van ramen en gevelglas.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Dieptereiniging', desc: 'Intensieve en specialistische reiniging van vloeren en sanitaire ruimtes.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Spoed- en calamiteitenschoonmaak', desc: 'Snelle inzet bij calamiteiten en urgente situaties.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' }
      ],
      galleryTitle: 'Werk in de Praktijk',
      targetsTitle: 'Doelgroepen – Schoonmaak',
      targets: ['Bedrijven en kantoren', 'Gemeenten en instellingen', 'Bouwbedrijven en aannemers', 'Vastgoedbeheerders en VvE\'s', 'Scholen en zorginstellingen']
    },
    contact: {
      title: 'Contact',
      intro: 'Neem vrijblijvend contact met ons op voor meer informatie of een offerte op maat. TGT Diensten denkt actief met u mee.',
      labels: {
        address: 'Adres',
        phone: 'Telefoon',
        email: 'E-mail',
        formTitle: 'Contactformulier',
        name: 'Naam',
        subject: 'Onderwerp',
        message: 'Bericht',
        send: 'Verstuur bericht',
        options: {
          offer: 'Offerte aanvraag',
          collab: 'Samenwerkingsverzoek',
          general: 'Algemene vraag'
        }
      },
      info: {
        addressLine1: 'Industrieweg 101',
        addressLine2: '1234 AB, Stad',
        phone: '+3168606118',
        email: 'info@tgt-diensten.nl',
        kvk: '12345678',
        btw: 'NL87654321B01'
      }
    },
    footer: {
      company: 'TGT Diensten',
      desc: 'Verkeer & Schoonmaak onder één organisatie. Professionele dienstverlening voor bedrijven, gemeenten en organisaties.',
      legalTitle: 'Juridisch',
      tradeNames: 'Handelsnamen',
      links: {
        terms: 'Algemene Voorwaarden',
        privacy: 'Privacyverklaring',
        cookies: 'Cookiebeleid'
      },
      rights: 'Alle rechten voorbehouden.'
    }
  },
  en: {
    nav: {
      home: 'Home',
      traffic: 'TGT Diensten – Traffic',
      cleaning: 'TGT Diensten – Cleaning',
      contact: 'Contact',
    },
    images: {
      homeHero: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=1600&auto=format&fit=crop',
      trafficCard: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop',
      cleaningCard: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop',
      trafficHero: 'https://images.unsplash.com/photo-1621905251189-fc015acafd31?q=80&w=1600&auto=format&fit=crop',
      cleaningHero: 'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop',
      trafficGallery: [
        'https://images.unsplash.com/photo-1584279471375-359ae9767290?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1552063989-563b0a708eb1?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1455459182396-ae46100617cb?q=80&w=800&auto=format&fit=crop'
      ],
      cleaningGallery: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1527697361188-7880b5b9a61e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=800&auto=format&fit=crop'
      ]
    },
    home: {
      tag: 'Professional Services',
      title: 'TGT Diensten',
      subtitle: 'Traffic & Cleaning under one organization',
      description1: 'TGT Diensten is a professional and versatile service company, active throughout the Netherlands. We provide reliable and quality services in traffic management and professional cleaning.',
      description2: 'Thanks to our clear structure, flexible deployment and professional approach, we fully support our clients, both for temporary projects and long-term collaborations.',
      ctaPrimary: 'Contact us',
      ctaSecondary: 'Request a quote'
    },
    divisions: {
      traffic: {
        title: 'TGT Diensten – Traffic',
        desc: 'Specialist in traffic management and traffic safety. We provide certified traffic controllers, temporary traffic measures, traffic plans (CROW 96b) and 24/7 emergency deployment.',
        link: 'View services'
      },
      cleaning: {
        title: 'TGT Diensten – Cleaning',
        desc: 'Professional cleaning services for companies, institutions and construction projects. With permanent teams, clear agreements and constant quality control, we ensure clean and representative environments.',
        link: 'View services'
      }
    },
    values: {
      title: 'Our Core Values',
      labels: ["Safety", "Reliability", "Professionalism", "Flexibility", "Quality"]
    },
    method: {
      title: 'Methodology',
      subtitle: 'Our structured approach for every project.',
      steps: [
        { title: "Inventory", desc: "Analysis of the situation, wishes and requirements of the client." },
        { title: "Preparation", desc: "Drawing up a plan of action and clear agreements." },
        { title: "Execution", desc: "Professional execution by experienced and permanent teams." },
        { title: "Evaluation", desc: "Control, evaluation and quality assurance." },
      ]
    },
    rates: {
      title: 'Rates',
      traffic: {
        title: 'Traffic (indicative)',
        price: 'Custom basis',
        sub: 'For traffic services we work exclusively on the basis of customization and quotation.'
      },
      cleaning: {
        title: 'Cleaning (indicative)',
        items: [
          { l: "Office cleaning", p: "On request" },
          { l: "Industrial cleaning", p: "On request" },
          { l: "Construction & delivery cleaning", p: "On request" },
          { l: "HOA (VvE) cleaning", p: "On request" },
          { l: "Window cleaning", p: "On request" },
        ]
      },
      disclaimer: 'All rates are provided exclusively via a quotation. The quotation is always leading.'
    },
    trafficPage: {
      heroTitle: 'TGT Diensten – Traffic',
      heroDesc: 'TGT Diensten – Traffic specializes in regulating, guiding and managing traffic flows during infrastructural works, events and temporary traffic situations. We work with certified traffic controllers and in accordance with applicable laws and regulations, including the CROW guidelines (CROW 96b). Our focus is on safety, efficiency and clear communication on location.',
      servicesTitle: 'Traffic Services',
      services: [
        { title: 'Certified traffic controllers', desc: 'Professionally trained and certified traffic controllers for various traffic situations.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Temporary traffic measures (TVM)', desc: 'Placement, maintenance and removal of temporary traffic measures and signage.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Traffic plans (CROW 96b)', desc: 'Preparation of clear and approved traffic plans in accordance with applicable guidelines.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Traffic guidance at events', desc: 'Safe and orderly traffic flow at events and public gatherings.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Parking and crowd management', desc: 'Structure and flow of traffic and visitor flows on location.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' },
        { title: 'Emergency deployment (24/7)', desc: 'Rapid deployment in case of calamities and unexpected traffic situations.', image: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop' }
      ],
      complianceTitle: 'Compliance & Legislation',
      complianceText: '"TGT Diensten – Traffic works fully in accordance with all relevant laws and regulations, including CROW 96b, guidelines for traffic controllers, and municipal and local regulations. Safety and compliance are always central."',
      galleryTitle: 'Work in Practice',
      targetsTitle: 'Target Groups – Traffic',
      targets: ['Contractors and infrastructure companies', 'Municipalities', 'Event organizations', 'Project developers']
    },
    cleaningPage: {
      heroTitle: 'TGT Diensten – Cleaning',
      heroDesc: 'TGT Diensten – Cleaning provides professional and reliable cleaning services to companies, institutions and construction projects throughout the Netherlands. We ensure clean, hygienic and representative environments, fully tailored to the wishes and requirements of our clients.',
      servicesTitle: 'Cleaning Services',
      services: [
        { title: 'Office cleaning', desc: 'Structural cleaning of offices and workplaces.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Industrial cleaning', desc: 'Cleaning of business premises, logistics spaces and facilities.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Construction & delivery cleaning', desc: 'Thorough cleaning after construction and renovation work.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'HOA (VvE) cleaning', desc: 'Cleaning of common areas in residential complexes.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Window cleaning', desc: 'Professional cleaning of windows and facade glass.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Deep cleaning', desc: 'Intensive and specialized cleaning of floors and sanitary areas.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' },
        { title: 'Emergency cleaning', desc: 'Rapid deployment in case of calamities and urgent situations.', image: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop' }
      ],
      galleryTitle: 'Work in Practice',
      targetsTitle: 'Target Groups – Cleaning',
      targets: ['Companies and offices', 'Municipalities and institutions', 'Construction companies and contractors', 'Real estate managers and HOAs', 'Schools and healthcare institutions']
    },
    contact: {
      title: 'Contact',
      intro: 'Feel free to contact us for more information or a customized quote. TGT Diensten actively thinks along with you.',
      labels: {
        address: 'Address',
        phone: 'Phone',
        email: 'Email',
        formTitle: 'Contact Form',
        name: 'Name',
        subject: 'Subject',
        message: 'Message',
        send: 'Send message',
        options: {
          offer: 'Quote request',
          collab: 'Collaboration request',
          general: 'General question'
        }
      },
      info: {
        addressLine1: 'Industrieweg 101',
        addressLine2: '1234 AB, Stad',
        phone: '+3168606118',
        email: 'info@tgt-diensten.nl',
        kvk: '12345678',
        btw: 'NL87654321B01'
      }
    },
    footer: {
      company: 'TGT Diensten',
      desc: 'Traffic & Cleaning under one organization. Professional services for companies, municipalities and organizations.',
      legalTitle: 'Legal',
      tradeNames: 'Trade Names',
      links: {
        terms: 'General Terms and Conditions',
        privacy: 'Privacy Statement',
        cookies: 'Cookie Policy'
      },
      rights: 'All rights reserved.'
    }
  }
};