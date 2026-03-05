export type Language = 'en' | 'es' | 'fr';

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      services: 'Services',
      testimonials: 'Testimonials',
      process: 'Process',
      faq: 'FAQ',
      contact: 'Contact',
      bookNow: 'Book Now',
    },
    // Hero Section
    hero: {
      badge: 'Premium PMU Services in Alicante',
      title: 'Premium Permanent Makeup in Alicante',
      subtitle: 'Wake Up Beautiful Every Day',
      description: 'Transform your look with expert permanent makeup artistry. Natural, long-lasting results that enhance your unique beauty.',
      cta: {
        primary: 'Book Free Consultation',
        secondary: 'View Portfolio',
      },
      trust: {
        clients: '500+ Happy Clients',
        certified: 'Certified Artist',
        products: 'Premium Products',
        sterilized: '100% Sterilized',
      },
    },
    // Problem Section
    problem: {
      title: 'Tired of Waking Up Early to Do Your Makeup?',
      subtitle: 'We understand your daily struggle',
      painPoints: [
        'Eyebrow pencils that smudge halfway through the day',
        'Uneven, asymmetrical brows that never look right',
        'Hours wasted every week on makeup routines',
        'Lipstick that disappears after every meal',
        'Eyeliner that runs and creates raccoon eyes',
      ],
      solution: {
        title: 'Imagine This Instead...',
        description: 'Perfect brows, defined lips, and enhanced eyes that stay beautiful 24/7. No more daily makeup routine. No more touch-ups. Just effortless beauty that lasts.',
      },
    },
    // Services Section
    services: {
      title: 'Our Premium Services',
      subtitle: 'Enhance your natural beauty with our expert treatments',
      notSure: 'Not sure which service is right for you?',
      notSureCta: 'Book a Free Consultation',
      items: [
        {
          name: 'Microblading',
          description: 'Create natural-looking, hair-like strokes for perfectly shaped eyebrows. Ideal for sparse, over-plucked, or thinning brows.',
          price: 'From €250',
          duration: '2-3 hours',
          includes: ['Consultation', 'Touch-up session', 'Aftercare kit'],
        },
        {
          name: 'Lip Blush',
          description: 'Add natural color and definition to your lips. Perfect for uneven lip tone, thin lips, or those wanting a permanent lip tint.',
          price: 'From €280',
          duration: '2-2.5 hours',
          includes: ['Color consultation', 'Touch-up session', 'Healing balm'],
        },
        {
          name: 'Permanent Eyeliner',
          description: 'Define your eyes with precise, long-lasting eyeliner. Choose from subtle lash enhancement to more dramatic styles.',
          price: 'From €200',
          duration: '1.5-2 hours',
          includes: ['Style consultation', 'Touch-up session', 'Aftercare guide'],
        },
      ],
      cta: 'Book Consultation',
    },
    // Testimonials Section
    testimonials: {
      title: 'What Our Clients Say',
      subtitle: 'Real stories from real clients',
      reviews: [
        {
          name: 'Maria G.',
          location: 'Alicante',
          rating: 5,
          text: 'Absolutely amazing work! Pamela transformed my sparse brows into perfect natural-looking arches. I wake up beautiful every day now!',
          treatment: 'Microblading',
        },
        {
          name: 'Sophie L.',
          location: 'Valencia',
          rating: 5,
          text: 'The lip blush is incredible! My lips have never looked this good. The color is so natural and lasts all day. Worth every penny!',
          treatment: 'Lip Blush',
        },
        {
          name: 'Carmen R.',
          location: 'Benidorm',
          rating: 5,
          text: 'I was nervous about permanent makeup, but Pamela made me feel so comfortable. The results exceeded my expectations!',
          treatment: 'Eyeliner',
        },
        {
          name: 'Ana M.',
          location: 'Alicante',
          rating: 5,
          text: 'Professional, talented, and so detail-oriented. My brows look flawless! I recommend Pamela to everyone I know.',
          treatment: 'Microblading',
        },
        {
          name: 'Laura P.',
          location: 'Elche',
          rating: 5,
          text: 'After years of overplucking, I finally have brows again! The microblading is so natural that no one can tell.',
          treatment: 'Microblading',
        },
        {
          name: 'Isabel T.',
          location: 'Alicante',
          rating: 5,
          text: 'The eyeliner is perfect! No more smudging or running. I save so much time every morning. Thank you, Pamela!',
          treatment: 'Eyeliner',
        },
      ],
      googleReviews: 'See Our Google Reviews',
      rating: '4.9/5',
      totalReviews: '200+ Reviews',
    },
    // Process Section
    process: {
      title: 'Your Journey to Effortless Beauty',
      subtitle: 'Simple 4-step process for stunning results',
      steps: [
        {
          number: '01',
          title: 'Free Consultation',
          description: 'We discuss your goals, analyze your features, and create a personalized plan. No commitment, just expert advice.',
        },
        {
          number: '02',
          title: 'Booking',
          description: 'Choose your preferred date and time. A small deposit secures your appointment.',
        },
        {
          number: '03',
          title: 'Your Session',
          description: 'Relax in our studio while we work our magic. Comfortable, professional, and always focused on your satisfaction.',
        },
        {
          number: '04',
          title: 'Follow-up Care',
          description: 'A complimentary touch-up session ensures perfect results. Plus, ongoing support throughout your healing journey.',
        },
      ],
    },
    // Offer Section
    offer: {
      badge: 'Limited Time Offer',
      title: 'January 2026 Special',
      subtitle: 'Start the New Year with Confidence',
      description: 'Book your appointment in January and receive exclusive benefits!',
      includesTitle: 'What\'s Included',
      includes: [
        'Free consultation (€50 value)',
        'Premium aftercare kit (€30 value)',
        'Complimentary touch-up session',
        '15% off your first treatment',
      ],
      value: 'Total Value: €80+ in Free Benefits',
      cta: 'Claim Your Spot Now',
      spots: 'Only 5 spots left this month!',
      terms: 'Valid for new clients. Cannot be combined with other offers.',
    },
    // FAQ Section
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about permanent makeup',
      stillHaveQuestions: 'Still Have Questions?',
      stillHaveQuestionsDesc: 'Book a free consultation and we\'ll answer all your questions in person.',
      stillHaveQuestionsCta: 'Book Free Consultation',
      items: [
        {
          question: 'Is permanent makeup painful?',
          answer: 'Most clients describe the sensation as mild discomfort rather than pain. We use high-quality topical anesthetics to ensure your comfort throughout the procedure. Many clients even fall asleep during their session!',
        },
        {
          question: 'How long does permanent makeup last?',
          answer: 'Permanent makeup typically lasts 1-3 years, depending on your skin type, lifestyle, and sun exposure. Annual touch-ups are recommended to maintain the best results. We offer touch-up sessions to keep your look fresh.',
        },
        {
          question: 'Is permanent makeup safe?',
          answer: 'Absolutely! We use only premium, hypoallergenic pigments and disposable, sterilized needles for each client. Our studio follows strict hygiene protocols and is fully licensed. Your safety is our top priority.',
        },
        {
          question: 'How much does it cost?',
          answer: 'Our services range from €200 for eyeliner to €280 for lip blush. Each service includes a consultation, the initial session, and a touch-up. We offer payment plans and accept various payment methods.',
        },
        {
          question: 'What is the recovery time?',
          answer: 'Initial healing takes about 7-10 days. During this time, you\'ll follow a simple aftercare routine. Full color settling takes 4-6 weeks. Most clients return to normal activities immediately after their appointment.',
        },
        {
          question: 'Can I wear makeup after the procedure?',
          answer: 'We recommend avoiding makeup on the treated area for 7-10 days while healing. After that, you can wear makeup as usual. The great news is you\'ll need much less makeup overall!',
        },
        {
          question: 'Will it look natural?',
          answer: 'Yes! Our specialty is creating natural-looking results that enhance your features without looking artificial. We customize the shape, color, and style to complement your unique face and preferences.',
        },
        {
          question: 'How do I prepare for my appointment?',
          answer: 'Avoid alcohol, caffeine, and blood-thinning medications 24-48 hours before. Come with clean skin (no makeup on the treatment area). We\'ll send you detailed prep instructions when you book.',
        },
        {
          question: 'What if I don\'t like the results?',
          answer: 'Your satisfaction is guaranteed. We work closely with you during the design phase to ensure you love the shape and color before we begin. Our touch-up session allows for any adjustments.',
        },
        {
          question: 'Do you offer touch-ups?',
          answer: 'Yes! Every service includes a complimentary touch-up session 4-8 weeks after your initial appointment. Annual touch-ups are available at discounted rates for returning clients.',
        },
      ],
    },
    // Contact Section
    contact: {
      title: 'Ready to Transform Your Look?',
      subtitle: 'Book your free consultation today',
      description: 'Take the first step towards effortless beauty. No commitment, just expert advice tailored to you.',
      cta: 'Book Free Consultation',
      whatsapp: 'Message on WhatsApp',
      or: 'or contact us directly',
      phone: '+34 XXX XXX XXX',
      email: 'info@pamelak-pmu.com',
      address: 'Alicante, Spain',
      quickResponse: 'Quick Response',
      quickResponseTime: 'Usually reply within 1 hour',
      sendMessage: 'Send a Message',
      followUs: 'Follow us:',
      workingHours: 'Mon - Fri: 10am - 7pm',
      workingHoursSat: 'Sat: 10am - 2pm',
      formName: 'Name',
      formNamePlaceholder: 'Your name',
      formPhone: 'Phone',
      formPhonePlaceholder: 'Your phone',
      formEmail: 'Email',
      formEmailPlaceholder: 'Your email',
      formMessage: 'Message',
      formMessagePlaceholder: 'Tell us about what you\'re looking for...',
      formSubmit: 'Send Message',
    },
    // Footer
    footer: {
      tagline: 'Enhancing Natural Beauty',
      description: 'Professional permanent makeup services in Alicante. Expert artistry, premium products, and personalized results.',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      followUs: 'Follow Us',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      copyright: '© 2026 Pamela K - PMU Artist. All rights reserved.',
      paymentMethods: 'Payment Methods Accepted',
    },
    // WhatsApp
    whatsapp: {
      message: 'Hi! I\'m interested in your permanent makeup services. I\'d like to book a free consultation.',
    },
  },
  es: {
    // Navigation
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      testimonials: 'Testimonios',
      process: 'Proceso',
      faq: 'FAQ',
      contact: 'Contacto',
      bookNow: 'Reservar',
    },
    // Hero Section
    hero: {
      badge: 'Servicios PMU Premium en Alicante',
      title: 'Maquillaje Permanente Premium en Alicante',
      subtitle: 'Despierta Bella Cada Día',
      description: 'Transforma tu look con maquillaje permanente experto. Resultados naturales y duraderos que realzan tu belleza única.',
      cta: {
        primary: 'Reservar Consulta Gratis',
        secondary: 'Ver Portfolio',
      },
      trust: {
        clients: '500+ Clientas Felices',
        certified: 'Artista Certificada',
        products: 'Productos Premium',
        sterilized: '100% Esterilizado',
      },
    },
    // Problem Section
    problem: {
      title: '¿Cansada de Madrugar para Maquillarte?',
      subtitle: 'Entendemos tu lucha diaria',
      painPoints: [
        'Lápices de cejas que se corren a mitad del día',
        'Cejas desiguales y asimétricas que nunca quedan bien',
        'Horas perdidas cada semana en rutinas de maquillaje',
        'Pintalabios que desaparece después de cada comida',
        'Delineado que corre y crea ojos de mapache',
      ],
      solution: {
        title: 'Imagina Esto En Su Lugar...',
        description: 'Cejas perfectas, labios definidos y ojos realzados que se mantienen hermosos 24/7. No más rutina diaria de maquillaje. No más retoques. Solo belleza sin esfuerzo que dura.',
      },
    },
    // Services Section
    services: {
      title: 'Nuestros Servicios Premium',
      subtitle: 'Realza tu belleza natural con nuestros tratamientos expertos',
      notSure: '¿No estás segura de qué servicio es el adecuado para ti?',
      notSureCta: 'Reserva una Consulta Gratis',
      items: [
        {
          name: 'Microblading',
          description: 'Crea trazos naturales como cabello para cejas perfectamente definidas. Ideal para cejas escasas, depiladas en exceso o adelgazadas.',
          price: 'Desde 250€',
          duration: '2-3 horas',
          includes: ['Consulta', 'Sesión de retoque', 'Kit de cuidados'],
        },
        {
          name: 'Lip Blush',
          description: 'Añade color natural y definición a tus labios. Perfecto para tonos desiguales, labios finos o quienes desean un tinte labial permanente.',
          price: 'Desde 280€',
          duration: '2-2.5 horas',
          includes: ['Consulta de color', 'Sesión de retoque', 'Bálsamo curativo'],
        },
        {
          name: 'Delineado Permanente',
          description: 'Define tus ojos con delineado preciso y duradero. Elige desde un sutil realce de pestañas hasta estilos más dramáticos.',
          price: 'Desde 200€',
          duration: '1.5-2 horas',
          includes: ['Consulta de estilo', 'Sesión de retoque', 'Guía de cuidados'],
        },
      ],
      cta: 'Reservar Consulta',
    },
    // Testimonials Section
    testimonials: {
      title: 'Lo Que Dicen Nuestras Clientas',
      subtitle: 'Historias reales de clientas reales',
      reviews: [
        {
          name: 'María G.',
          location: 'Alicante',
          rating: 5,
          text: '¡Trabajo absolutamente increíble! Pamela transformó mis cejas escasas en arcos perfectos y naturales. ¡Ahora despierto bella cada día!',
          treatment: 'Microblading',
        },
        {
          name: 'Sofía L.',
          location: 'Valencia',
          rating: 5,
          text: '¡El lip blush es increíble! Mis labios nunca habían lucido tan bien. El color es tan natural y dura todo el día. ¡Vale cada euro!',
          treatment: 'Lip Blush',
        },
        {
          name: 'Carmen R.',
          location: 'Benidorm',
          rating: 5,
          text: 'Estaba nerviosa por el maquillaje permanente, pero Pamela me hizo sentir muy cómoda. ¡Los resultados superaron mis expectativas!',
          treatment: 'Delineado',
        },
        {
          name: 'Ana M.',
          location: 'Alicante',
          rating: 5,
          text: 'Profesional, talentosa y muy detallista. ¡Mis cejas se ven impecables! Recomiendo a Pamela a todos los que conozco.',
          treatment: 'Microblading',
        },
        {
          name: 'Laura P.',
          location: 'Elche',
          rating: 5,
          text: '¡Después de años de depilarme en exceso, finalmente tengo cejas de nuevo! El microblading es tan natural que nadie se da cuenta.',
          treatment: 'Microblading',
        },
        {
          name: 'Isabel T.',
          location: 'Alicante',
          rating: 5,
          text: '¡El delineado es perfecto! No más manchas ni corridos. Ahorro mucho tiempo cada mañana. ¡Gracias, Pamela!',
          treatment: 'Delineado',
        },
      ],
      googleReviews: 'Ver Reseñas de Google',
      rating: '4.9/5',
      totalReviews: '200+ Reseñas',
    },
    // Process Section
    process: {
      title: 'Tu Camino hacia la Belleza Sin Esfuerzo',
      subtitle: 'Proceso simple de 4 pasos para resultados impresionantes',
      steps: [
        {
          number: '01',
          title: 'Consulta Gratis',
          description: 'Discutimos tus objetivos, analizamos tus rasgos y creamos un plan personalizado. Sin compromiso, solo asesoría experta.',
        },
        {
          number: '02',
          title: 'Reserva',
          description: 'Elige tu fecha y hora preferida. Un pequeño depósito asegura tu cita.',
        },
        {
          number: '03',
          title: 'Tu Sesión',
          description: 'Relájate en nuestro estudio mientras hacemos magia. Cómodo, profesional y siempre enfocado en tu satisfacción.',
        },
        {
          number: '04',
          title: 'Seguimiento',
          description: 'Una sesión de retoque gratuita garantiza resultados perfectos. Además, apoyo continuo durante tu proceso de curación.',
        },
      ],
    },
    // Offer Section
    offer: {
      badge: 'Oferta por Tiempo Limitado',
      title: 'Especial Enero 2026',
      subtitle: 'Comienza el Año Nuevo con Confianza',
      description: '¡Reserva tu cita en Enero y recibe beneficios exclusivos!',
      includesTitle: 'Qué Incluye',
      includes: [
        'Consulta gratis (valor 50€)',
        'Kit de cuidados premium (valor 30€)',
        'Sesión de retoque gratuita',
        '15% de descuento en tu primer tratamiento',
      ],
      value: 'Valor Total: Más de 80€ en Beneficios Gratis',
      cta: 'Reserva Tu Cita Ahora',
      spots: '¡Solo quedan 5 plazas este mes!',
      terms: 'Válido para nuevas clientas. No acumulable con otras ofertas.',
    },
    // FAQ Section
    faq: {
      title: 'Preguntas Frecuentes',
      subtitle: 'Todo lo que necesitas saber sobre el maquillaje permanente',
      stillHaveQuestions: '¿Todavía Tienes Preguntas?',
      stillHaveQuestionsDesc: 'Reserva una consulta gratis y responderemos todas tus preguntas en persona.',
      stillHaveQuestionsCta: 'Reservar Consulta Gratis',
      items: [
        {
          question: '¿El maquillaje permanente duele?',
          answer: 'La mayoría de las clientas describen la sensación como una molestia leve más que dolor. Usamos anestésicos tópicos de alta calidad para asegurar tu comodidad durante todo el procedimiento. ¡Muchas clientas incluso se duermen durante su sesión!',
        },
        {
          question: '¿Cuánto dura el maquillaje permanente?',
          answer: 'El maquillaje permanente típicamente dura 1-3 años, dependiendo de tu tipo de piel, estilo de vida y exposición al sol. Se recomiendan retoques anuales para mantener los mejores resultados. Ofrecemos sesiones de retoque para mantener tu look fresco.',
        },
        {
          question: '¿Es seguro el maquillaje permanente?',
          answer: '¡Absolutamente! Usamos solo pigmentos premium hipoalergénicos y agujas desechables esterilizadas para cada clienta. Nuestro estudio sigue protocolos estrictos de higiene y está completamente autorizado. Tu seguridad es nuestra máxima prioridad.',
        },
        {
          question: '¿Cuánto cuesta?',
          answer: 'Nuestros servicios van desde 200€ para delineado hasta 280€ para lip blush. Cada servicio incluye una consulta, la sesión inicial y un retoque. Ofrecemos planes de pago y aceptamos varios métodos de pago.',
        },
        {
          question: '¿Cuál es el tiempo de recuperación?',
          answer: 'La curación inicial toma aproximadamente 7-10 días. Durante este tiempo, seguirás una rutina simple de cuidados. El asentamiento completo del color toma 4-6 semanas. La mayoría de las clientas vuelven a sus actividades normales inmediatamente después de su cita.',
        },
        {
          question: '¿Puedo usar maquillaje después del procedimiento?',
          answer: 'Recomendamos evitar el maquillaje en el área tratada por 7-10 días mientras cicatriza. Después, puedes usar maquillaje como de costumbre. ¡La gran noticia es que necesitarás mucho menos maquillaje en general!',
        },
        {
          question: '¿Se verá natural?',
          answer: '¡Sí! Nuestra especialidad es crear resultados naturales que realzan tus rasgos sin verse artificiales. Personalizamos la forma, color y estilo para complementar tu rostro único y preferencias.',
        },
        {
          question: '¿Cómo me preparo para mi cita?',
          answer: 'Evita alcohol, cafeína y medicamentos anticoagulantes 24-48 horas antes. Ven con la piel limpia (sin maquillaje en el área de tratamiento). Te enviaremos instrucciones detalladas de preparación cuando reserves.',
        },
        {
          question: '¿Qué pasa si no me gustan los resultados?',
          answer: 'Tu satisfacción está garantizada. Trabajamos contigo durante la fase de diseño para asegurar que ames la forma y color antes de comenzar. Nuestra sesión de retoque permite cualquier ajuste.',
        },
        {
          question: '¿Ofrecen retoques?',
          answer: '¡Sí! Cada servicio incluye una sesión de retoque gratuita 4-8 semanas después de tu cita inicial. Los retoques anuales están disponibles a tarifas con descuento para clientas recurrentes.',
        },
      ],
    },
    // Contact Section
    contact: {
      title: '¿Lista para Transformar Tu Look?',
      subtitle: 'Reserva tu consulta gratis hoy',
      description: 'Da el primer paso hacia la belleza sin esfuerzo. Sin compromiso, solo asesoría experta personalizada para ti.',
      cta: 'Reservar Consulta Gratis',
      whatsapp: 'Mensaje por WhatsApp',
      or: 'o contáctanos directamente',
      phone: '+34 XXX XXX XXX',
      email: 'info@pamelak-pmu.com',
      address: 'Alicante, España',
      quickResponse: 'Respuesta Rápida',
      quickResponseTime: 'Normalmente respondemos en 1 hora',
      sendMessage: 'Envía un Mensaje',
      followUs: 'Síguenos:',
      workingHours: 'Lun - Vie: 10am - 7pm',
      workingHoursSat: 'Sáb: 10am - 2pm',
      formName: 'Nombre',
      formNamePlaceholder: 'Tu nombre',
      formPhone: 'Teléfono',
      formPhonePlaceholder: 'Tu teléfono',
      formEmail: 'Email',
      formEmailPlaceholder: 'Tu email',
      formMessage: 'Mensaje',
      formMessagePlaceholder: 'Cuéntanos qué estás buscando...',
      formSubmit: 'Enviar Mensaje',
    },
    // Footer
    footer: {
      tagline: 'Realzando la Belleza Natural',
      description: 'Servicios profesionales de maquillaje permanente en Alicante. Arte experto, productos premium y resultados personalizados.',
      quickLinks: 'Enlaces Rápidos',
      services: 'Servicios',
      contact: 'Contacto',
      followUs: 'Síguenos',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio',
      copyright: '© 2026 Pamela K - PMU Artist. Todos los derechos reservados.',
      paymentMethods: 'Métodos de Pago Aceptados',
    },
    // WhatsApp
    whatsapp: {
      message: '¡Hola! Estoy interesada en sus servicios de maquillaje permanente. Me gustaría reservar una consulta gratis.',
    },
  },
  fr: {
    // Navigation
    nav: {
      home: 'Accueil',
      services: 'Services',
      testimonials: 'Témoignages',
      process: 'Processus',
      faq: 'FAQ',
      contact: 'Contact',
      bookNow: 'Réserver',
    },
    // Hero Section
    hero: {
      badge: 'Services PMU Premium à Alicante',
      title: 'Maquillage Permanent Premium à Alicante',
      subtitle: 'Réveillez-vous Belle Chaque Jour',
      description: 'Transformez votre look avec un maquillage permanent expert. Des résultats naturels et durables qui subliment votre beauté unique.',
      cta: {
        primary: 'Réserver Consultation Gratuite',
        secondary: 'Voir Portfolio',
      },
      trust: {
        clients: '500+ Clients Satisfaits',
        certified: 'Artiste Certifiée',
        products: 'Produits Premium',
        sterilized: '100% Stérilisé',
      },
    },
    // Problem Section
    problem: {
      title: 'Fatiguée de Vous Lever Tôt pour Vous Maquiller?',
      subtitle: 'Nous comprenons votre lutte quotidienne',
      painPoints: [
        'Crayons à sourcils qui coulent en milieu de journée',
        'Sourcils inégaux et asymétriques qui ne sont jamais parfaits',
        'Heures perdues chaque semaine en routines de maquillage',
        'Rouge à lèvres qui disparaît après chaque repas',
        'Eyeliner qui coule et crée des yeux de raton laveur',
      ],
      solution: {
        title: 'Imaginez Plutôt Cela...',
        description: 'Des sourcils parfaits, des lèvres définies et des yeux sublimés qui restent magnifiques 24/7. Plus de routine de maquillage quotidienne. Plus de retouches. Juste une beauté sans effort qui dure.',
      },
    },
    // Services Section
    services: {
      title: 'Nos Services Premium',
      subtitle: 'Sublimez votre beauté naturelle avec nos traitements experts',
      notSure: 'Vous ne savez pas quel service vous convient?',
      notSureCta: 'Réserver une Consultation Gratuite',
      items: [
        {
          name: 'Microblading',
          description: 'Créez des traits naturels ressemblant à des poils pour des sourcils parfaitement dessinés. Idéal pour les sourcils clairsemés, trop épilés ou qui s\'amincissent.',
          price: 'À partir de 250€',
          duration: '2-3 heures',
          includes: ['Consultation', 'Session de retouche', 'Kit de soins'],
        },
        {
          name: 'Lip Blush',
          description: 'Ajoutez de la couleur naturelle et de la définition à vos lèvres. Parfait pour les teintes irrégulières, les lèvres fines ou ceux qui désirent un teint permanent.',
          price: 'À partir de 280€',
          duration: '2-2.5 heures',
          includes: ['Consultation couleur', 'Session de retouche', 'Baume cicatrisant'],
        },
        {
          name: 'Eyeliner Permanent',
          description: 'Définissez vos yeux avec un eyeliner précis et durable. Choisissez parmi une subtile rehausse des cils ou des styles plus dramatiques.',
          price: 'À partir de 200€',
          duration: '1.5-2 heures',
          includes: ['Consultation style', 'Session de retouche', 'Guide de soins'],
        },
      ],
      cta: 'Réserver Consultation',
    },
    // Testimonials Section
    testimonials: {
      title: 'Ce Que Disent Nos Clients',
      subtitle: 'Histoires vraies de vrais clients',
      reviews: [
        {
          name: 'Maria G.',
          location: 'Alicante',
          rating: 5,
          text: 'Travail absolument incroyable! Pamela a transformé mes sourcils clairsemés en arcs parfaits et naturels. Je me réveille belle chaque jour maintenant!',
          treatment: 'Microblading',
        },
        {
          name: 'Sophie L.',
          location: 'Valence',
          rating: 5,
          text: 'Le lip blush est incroyable! Mes lèvres n\'ont jamais été aussi belles. La couleur est si naturelle et dure toute la journée. Ça vaut chaque centime!',
          treatment: 'Lip Blush',
        },
        {
          name: 'Carmen R.',
          location: 'Benidorm',
          rating: 5,
          text: 'J\'étais nerveuse à l\'idée du maquillage permanent, mais Pamela m\'a fait sentir très à l\'aise. Les résultats ont dépassé mes attentes!',
          treatment: 'Eyeliner',
        },
        {
          name: 'Ana M.',
          location: 'Alicante',
          rating: 5,
          text: 'Professionnelle, talentueuse et si minutieuse. Mes sourcils sont impeccables! Je recommande Pamela à tout le monde.',
          treatment: 'Microblading',
        },
        {
          name: 'Laura P.',
          location: 'Elche',
          rating: 5,
          text: 'Après des années d\'épilation excessive, j\'ai enfin des sourcils! Le microblading est si naturel que personne ne peut le dire.',
          treatment: 'Microblading',
        },
        {
          name: 'Isabel T.',
          location: 'Alicante',
          rating: 5,
          text: 'L\'eyeliner est parfait! Plus de coulures. J\'économise tellement de temps chaque matin. Merci, Pamela!',
          treatment: 'Eyeliner',
        },
      ],
      googleReviews: 'Voir Nos Avis Google',
      rating: '4.9/5',
      totalReviews: '200+ Avis',
    },
    // Process Section
    process: {
      title: 'Votre Chemin vers la Beauté Sans Effort',
      subtitle: 'Processus simple en 4 étapes pour des résultats éblouissants',
      steps: [
        {
          number: '01',
          title: 'Consultation Gratuite',
          description: 'Nous discutons de vos objectifs, analysons vos traits et créons un plan personnalisé. Sans engagement, juste des conseils d\'experts.',
        },
        {
          number: '02',
          title: 'Réservation',
          description: 'Choisissez votre date et heure préférées. Un petit acompte sécurise votre rendez-vous.',
        },
        {
          number: '03',
          title: 'Votre Session',
          description: 'Détendez-vous dans notre studio pendant que nous faisons notre magie. Confortable, professionnel et toujours axé sur votre satisfaction.',
        },
        {
          number: '04',
          title: 'Suivi',
          description: 'Une session de retouche gratuite assure des résultats parfaits. Plus, un soutien continu tout au long de votre guérison.',
        },
      ],
    },
    // Offer Section
    offer: {
      badge: 'Offre à Durée Limitée',
      title: 'Spécial Janvier 2026',
      subtitle: 'Commencez la Nouvelle Année avec Confiance',
      description: 'Réservez votre rendez-vous en Janvier et recevez des avantages exclusifs!',
      includesTitle: 'Ce Qui Est Inclus',
      includes: [
        'Consultation gratuite (valeur 50€)',
        'Kit de soins premium (valeur 30€)',
        'Session de retouche gratuite',
        '15% de réduction sur votre premier traitement',
      ],
      value: 'Valeur Totale: Plus de 80€ en Avantages Gratuits',
      cta: 'Réservez Votre Place',
      spots: 'Seulement 5 places restantes ce mois!',
      terms: 'Valide pour les nouveaux clients. Non cumulable avec d\'autres offres.',
    },
    // FAQ Section
    faq: {
      title: 'Questions Fréquentes',
      subtitle: 'Tout ce que vous devez savoir sur le maquillage permanent',
      stillHaveQuestions: 'Vous avez encore des questions?',
      stillHaveQuestionsDesc: 'Réservez une consultation gratuite et nous répondrons à toutes vos questions en personne.',
      stillHaveQuestionsCta: 'Réserver Consultation Gratuite',
      items: [
        {
          question: 'Est-ce que le maquillage permanent fait mal?',
          answer: 'La plupart des clients décrivent la sensation comme un léger inconfort plutôt que de la douleur. Nous utilisons des anesthésiques topiques de haute qualité pour assurer votre confort tout au long de la procédure. Beaucoup de clients s\'endorment même pendant leur session!',
        },
        {
          question: 'Combien de temps dure le maquillage permanent?',
          answer: 'Le maquillage permanent dure généralement 1-3 ans, selon votre type de peau, votre style de vie et l\'exposition au soleil. Des retouches annuelles sont recommandées pour maintenir les meilleurs résultats. Nous offrons des sessions de retouche pour garder votre look frais.',
        },
        {
          question: 'Est-ce que le maquillage permanent est sûr?',
          answer: 'Absolument! Nous utilisons uniquement des pigments premium hypoallergéniques et des aiguilles stérilisées jetables pour chaque client. Notre studio suit des protocoles d\'hygiène stricts et est entièrement agréé. Votre sécurité est notre priorité absolue.',
        },
        {
          question: 'Combien ça coûte?',
          answer: 'Nos services vont de 200€ pour l\'eyeliner à 280€ pour le lip blush. Chaque service comprend une consultation, la session initiale et une retouche. Nous offrons des plans de paiement et acceptons divers modes de paiement.',
        },
        {
          question: 'Quel est le temps de récupération?',
          answer: 'La guérison initiale prend environ 7-10 jours. Pendant ce temps, vous suivrez une routine de soins simple. L\'installation complète de la couleur prend 4-6 semaines. La plupart des clients reprennent leurs activités normales immédiatement après leur rendez-vous.',
        },
        {
          question: 'Puis-je porter du maquillage après la procédure?',
          answer: 'Nous recommandons d\'éviter le maquillage sur la zone traitée pendant 7-10 jours pendant la guérison. Après, vous pouvez porter du maquillage comme d\'habitude. La bonne nouvelle est que vous aurez besoin de beaucoup moins de maquillage en général!',
        },
        {
          question: 'Est-ce que ça aura l\'air naturel?',
          answer: 'Oui! Notre spécialité est de créer des résultats naturels qui subliment vos traits sans paraître artificiels. Nous personnalisons la forme, la couleur et le style pour compléter votre visage unique et vos préférences.',
        },
        {
          question: 'Comment me préparer pour mon rendez-vous?',
          answer: 'Évitez l\'alcool, la caféine et les médicaments anticoagulants 24-48 heures avant. Venez avec une peau propre (sans maquillage sur la zone de traitement). Nous vous enverrons des instructions de préparation détaillées lors de la réservation.',
        },
        {
          question: 'Que se passe-t-il si je n\'aime pas les résultats?',
          answer: 'Votre satisfaction est garantie. Nous travaillons étroitement avec vous pendant la phase de conception pour vous assurer d\'aimer la forme et la couleur avant de commencer. Notre session de retouche permet tout ajustement.',
        },
        {
          question: 'Offrez-vous des retouches?',
          answer: 'Oui! Chaque service comprend une session de retouche gratuite 4-8 semaines après votre rendez-vous initial. Des retouches annuelles sont disponibles à tarifs réduits pour les clients réguliers.',
        },
      ],
    },
    // Contact Section
    contact: {
      title: 'Prête à Transformer Votre Look?',
      subtitle: 'Réservez votre consultation gratuite aujourd\'hui',
      description: 'Faites le premier pas vers la beauté sans effort. Sans engagement, juste des conseils d\'experts personnalisés pour vous.',
      cta: 'Réserver Consultation Gratuite',
      whatsapp: 'Message sur WhatsApp',
      or: 'ou contactez-nous directement',
      phone: '+34 XXX XXX XXX',
      email: 'info@pamelak-pmu.com',
      address: 'Alicante, Espagne',
      quickResponse: 'Réponse Rapide',
      quickResponseTime: 'Nous répondons généralement en 1 heure',
      sendMessage: 'Envoyer un Message',
      followUs: 'Suivez-nous:',
      workingHours: 'Lun - Ven: 10h - 19h',
      workingHoursSat: 'Sam: 10h - 14h',
      formName: 'Nom',
      formNamePlaceholder: 'Votre nom',
      formPhone: 'Téléphone',
      formPhonePlaceholder: 'Votre téléphone',
      formEmail: 'Email',
      formEmailPlaceholder: 'Votre email',
      formMessage: 'Message',
      formMessagePlaceholder: 'Parlez-nous de ce que vous recherchez...',
      formSubmit: 'Envoyer le Message',
    },
    // Footer
    footer: {
      tagline: 'Sublimer la Beauté Naturelle',
      description: 'Services professionnels de maquillage permanent à Alicante. Expertise artistique, produits premium et résultats personnalisés.',
      quickLinks: 'Liens Rapides',
      services: 'Services',
      contact: 'Contact',
      followUs: 'Suivez-nous',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions d\'Utilisation',
      copyright: '© 2026 Pamela K - PMU Artist. Tous droits réservés.',
      paymentMethods: 'Méthodes de Paiement Acceptées',
    },
    // WhatsApp
    whatsapp: {
      message: 'Bonjour! Je suis intéressée par vos services de maquillage permanent. J\'aimerais réserver une consultation gratuite.',
    },
  },
} as const;

export type TranslationType = typeof translations.en;
