import { SectionId } from './types';

export const initialTranslations = {
  nl: {
    nav: {
      home: 'Home',
      traffic: 'TGT Verkeer',
      cleaning: 'TGT Clean Services',
      contact: 'Contact',
    },
    images: {
      homeHero: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=1600&auto=format&fit=crop',
      trafficCard: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop',
      cleaningCard: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop',
      trafficHero: 'https://images.unsplash.com/photo-1621905251189-fc015acafd31?q=80&w=1600&auto=format&fit=crop',
      cleaningHero: 'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop',
    },
    home: {
      tag: 'Bedrijfsprofiel',
      title: 'Algemene Bedrijfsintroductie',
      subtitle: 'TGT Group',
      description1: 'TGT Group is een professioneel en veelzijdig dienstverlenend bedrijf dat actief is in Nederland, gespecialiseerd in verkeersmanagement en schoonmaakdiensten.',
      description2: 'Wij ondersteunen bedrijven, gemeenten en organisaties met betrouwbare oplossingen die bijdragen aan veiligheid, orde en een schone werkomgeving.',
      ctaPrimary: 'Neem contact met ons op',
      ctaSecondary: 'Vraag een offerte aan'
    },
    divisions: {
      traffic: {
        title: 'TGT Verkeer',
        desc: 'Specialist in verkeersmanagement en verkeersveiligheid voor infrastructuur, evenementen en tijdelijke verkeerssituaties.',
        link: 'Bekijk divisie'
      },
      cleaning: {
        title: 'TGT Clean Services',
        desc: 'Professionele schoonmaakdiensten voor bedrijven, instellingen en bouwprojecten in heel Nederland.',
        link: 'Bekijk divisie'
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
        { title: "Inventarisatie", desc: "Wensen en behoeften" },
        { title: "Voorbereiding", desc: "Planning & afspraken" },
        { title: "Uitvoering", desc: "Professionele uitvoering" },
        { title: "Evaluatie", desc: "Kwaliteitscontrole" },
      ]
    },
    rates: {
      title: 'Tarieven',
      traffic: {
        title: 'Verkeer',
        price: 'Op aanvraag',
        sub: 'Afhankelijk van project en inzet.'
      },
      cleaning: {
        title: 'Schoonmaak',
        items: [
          { l: "Reguliere schoonmaak", p: "€22 – €30 p/u" },
          { l: "Kantoorschoonmaak", p: "vanaf €800 p/m" },
          { l: "Bouw & oplevering", p: "€28 – €35 p/u" },
          { l: "Glasbewassing", p: "€3 – €6 p/m²" },
          { l: "Spoed", p: "+25% tot +50%" },
        ]
      },
      disclaimer: '* Offerte is altijd leidend.'
    },
    trafficPage: {
      heroTitle: 'TGT Verkeer',
      heroDesc: 'TGT Verkeer is gespecialiseerd in het regelen, begeleiden en beheren van verkeersstromen bij infrastructurele werkzaamheden, evenementen en tijdelijke verkeerssituaties. Wij werken met gecertificeerde verkeersregelaars en volgens de geldende wet- en regelgeving, waaronder de CROW-richtlijnen.',
      servicesTitle: 'Diensten',
      services: [
        { title: 'Gecertificeerde verkeersregelaars', desc: 'Professionele begeleiding van verkeersstromen.' },
        { title: 'Tijdelijke verkeersmaatregelen (TVM)', desc: 'Plaatsing en onderhoud van bebording en afzettingen.' },
        { title: 'Verkeersplannen (CROW 96b)', desc: 'Gedetailleerde tekeningen en plannen voor vergunningaanvragen.' },
        { title: 'Verkeersbegeleiding bij evenementen', desc: 'Veilige in- en uitstroom van bezoekers.' },
        { title: 'Ondersteuning bij wegwerkzaamheden', desc: 'Veiligheid voor wegwerkers en weggebruikers.' },
        { title: 'Nood- en spoedinzet (24/7)', desc: 'Directe inzet bij calamiteiten.' }
      ],
      complianceTitle: 'Compliance & Wetgeving',
      complianceText: '"Wij werken volgens de geldende richtlijnen en wetgeving, waaronder CROW 96b, en leveren maatwerkoplossingen afgestemd op iedere situatie."',
      galleryTitle: 'Werk in de Praktijk',
      targetsTitle: 'Doelgroepen',
      targets: ['Aannemers', 'Gemeenten', 'Evenementenorganisaties', 'Infrabedrijven']
    },
    cleaningPage: {
      heroTitle: 'TGT Clean Services',
      heroDesc: 'TGT Clean Services levert professionele en betrouwbare schoonmaakdiensten aan bedrijven, instellingen en bouwprojecten door heel Nederland. Wij zorgen voor schone, hygiënische en representatieve omgevingen, afgestemd op de wensen van onze opdrachtgevers.',
      servicesTitle: 'Diensten',
      services: [
        { title: 'Kantoorschoonmaak', desc: 'Dagelijks of periodiek onderhoud van kantoorruimtes.' },
        { title: 'Bedrijfsschoonmaak', desc: 'Schoonmaak van bedrijfshallen en industriële omgevingen.' },
        { title: 'Bouw- en opleveringsschoonmaak', desc: 'Grondige reiniging na nieuwbouw of renovatie.' },
        { title: 'VvE-schoonmaak', desc: 'Schoonmaak van trappenhuizen en algemene ruimtes.' },
        { title: 'Glasbewassing', desc: 'Professionele glasbewassing voor binnen en buiten.' },
        { title: 'Dieptereiniging', desc: 'Intensieve reiniging van sanitair en keukens.' },
        { title: 'Spoed- en calamiteitenschoonmaak', desc: 'Directe actie bij waterschade of incidenten.' }
      ],
      galleryTitle: 'Werk in de Praktijk',
      targetsTitle: 'Doelgroepen',
      targets: ['Bedrijven en kantoren', 'Gemeenten', 'Bouwbedrijven en aannemers', 'Vastgoedbeheerders', 'Scholen en instellingen']
    },
    contact: {
      title: 'Contact',
      intro: 'Heeft u vragen over onze diensten of wilt u een samenwerking bespreken? Neem contact met ons op via onderstaande gegevens of het formulier.',
      labels: {
        address: 'Adres',
        phone: 'Telefoon',
        email: 'E-mail',
        formTitle: 'Stuur ons een bericht',
        name: 'Naam',
        subject: 'Onderwerp',
        message: 'Bericht',
        send: 'Verstuur bericht',
        options: {
          offer: 'Offerte aanvraag',
          collab: 'Samenwerkingsverzoek',
          general: 'Algemene vraag'
        }
      }
    },
    footer: {
      company: 'TGT Group',
      desc: 'Professionele dienstverlening voor overheid en bedrijfsleven.',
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
      traffic: 'TGT Traffic',
      cleaning: 'TGT Clean Services',
      contact: 'Contact',
    },
    images: {
      homeHero: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=1600&auto=format&fit=crop',
      trafficCard: 'https://images.unsplash.com/photo-1598226022830-e30018df91c5?q=80&w=800&auto=format&fit=crop',
      cleaningCard: 'https://images.unsplash.com/photo-1581578731117-10d52143b1e8?q=80&w=800&auto=format&fit=crop',
      trafficHero: 'https://images.unsplash.com/photo-1621905251189-fc015acafd31?q=80&w=1600&auto=format&fit=crop',
      cleaningHero: 'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop',
    },
    home: {
      tag: 'Corporate Profile',
      title: 'General Company Introduction',
      subtitle: 'TGT Group',
      description1: 'TGT Group is a professional and versatile service company active in the Netherlands, specializing in traffic management and cleaning services.',
      description2: 'We support companies, municipalities, and organizations with reliable solutions that contribute to safety, order, and a clean working environment.',
      ctaPrimary: 'Contact us',
      ctaSecondary: 'Request a quote'
    },
    divisions: {
      traffic: {
        title: 'TGT Traffic',
        desc: 'Specialist in traffic management and traffic safety for infrastructure, events, and temporary traffic situations.',
        link: 'View division'
      },
      cleaning: {
        title: 'TGT Clean Services',
        desc: 'Professional cleaning services for companies, institutions, and construction projects throughout the Netherlands.',
        link: 'View division'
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
        { title: "Inventory", desc: "Wishes and needs" },
        { title: "Preparation", desc: "Planning & agreements" },
        { title: "Execution", desc: "Professional execution" },
        { title: "Evaluation", desc: "Quality control" },
      ]
    },
    rates: {
      title: 'Rates',
      traffic: {
        title: 'Traffic',
        price: 'On request',
        sub: 'Depending on project and deployment.'
      },
      cleaning: {
        title: 'Cleaning',
        items: [
          { l: "Regular cleaning", p: "€22 – €30 p/h" },
          { l: "Office cleaning", p: "from €800 p/m" },
          { l: "Construction & delivery", p: "€28 – €35 p/h" },
          { l: "Window cleaning", p: "€3 – €6 p/m²" },
          { l: "Urgent", p: "+25% to +50%" },
        ]
      },
      disclaimer: '* Quotation is always leading.'
    },
    trafficPage: {
      heroTitle: 'TGT Traffic',
      heroDesc: 'TGT Traffic specializes in regulating, guiding, and managing traffic flows during infrastructural works, events, and temporary traffic situations. We work with certified traffic controllers and in accordance with applicable laws and regulations, including CROW guidelines.',
      servicesTitle: 'Services',
      services: [
        { title: 'Certified traffic controllers', desc: 'Professional guidance of traffic flows.' },
        { title: 'Temporary traffic measures (TVM)', desc: 'Placement and maintenance of signage and barriers.' },
        { title: 'Traffic plans (CROW 96b)', desc: 'Detailed drawings and plans for permit applications.' },
        { title: 'Traffic support for events', desc: 'Safe inflow and outflow of visitors.' },
        { title: 'Support for roadworks', desc: 'Safety for road workers and road users.' },
        { title: 'Emergency and urgent deployment (24/7)', desc: 'Immediate deployment in case of calamities.' }
      ],
      complianceTitle: 'Compliance & Legislation',
      complianceText: '"We work according to applicable guidelines and legislation, including CROW 96b, and provide custom solutions tailored to every situation."',
      galleryTitle: 'Work in Practice',
      targetsTitle: 'Target Groups',
      targets: ['Contractors', 'Municipalities', 'Event organizations', 'Infrastructure companies']
    },
    cleaningPage: {
      heroTitle: 'TGT Clean Services',
      heroDesc: 'TGT Clean Services provides professional and reliable cleaning services to companies, institutions, and construction projects throughout the Netherlands. We ensure clean, hygienic, and representative environments, tailored to the wishes of our clients.',
      servicesTitle: 'Services',
      services: [
        { title: 'Office cleaning', desc: 'Daily or periodic maintenance of office spaces.' },
        { title: 'Industrial cleaning', desc: 'Cleaning of industrial halls and environments.' },
        { title: 'Construction and delivery cleaning', desc: 'Thorough cleaning after new construction or renovation.' },
        { title: 'HOA (VvE) cleaning', desc: 'Cleaning of stairwells and common areas.' },
        { title: 'Window cleaning', desc: 'Professional window cleaning for indoors and outdoors.' },
        { title: 'Deep cleaning', desc: 'Intensive cleaning of sanitary facilities and kitchens.' },
        { title: 'Emergency and calamity cleaning', desc: 'Immediate action in case of water damage or incidents.' }
      ],
      galleryTitle: 'Work in Practice',
      targetsTitle: 'Target Groups',
      targets: ['Companies and offices', 'Municipalities', 'Construction companies and contractors', 'Real estate managers', 'Schools and institutions']
    },
    contact: {
      title: 'Contact',
      intro: 'Do you have questions about our services or want to discuss a collaboration? Contact us via the details below or the form.',
      labels: {
        address: 'Address',
        phone: 'Phone',
        email: 'Email',
        formTitle: 'Send us a message',
        name: 'Name',
        subject: 'Subject',
        message: 'Message',
        send: 'Send message',
        options: {
          offer: 'Quote request',
          collab: 'Collaboration request',
          general: 'General question'
        }
      }
    },
    footer: {
      company: 'TGT Group',
      desc: 'Professional services for government and businesses.',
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