export const PORTFOLIO_CONTENT = {
  siteTitle: 'Vidyaviha Peri | Software Engineer',
  profile: {
    firstName: 'Vidyaviha',
    lastName: 'Peri',
    fullName: 'Vidyaviha Peri',
    initials: 'VP',
    role: 'Software Engineer',
    location: 'Frisco, Texas',
    homeRoute: '/home',
    heroEyebrow: 'Software Engineer · Frisco, Texas',
    headline: 'Full-stack engineer focused on Angular, React, Java, and Spring Boot.',
    summary: 'I build responsive, accessible web applications and connect them to dependable REST services and enterprise data platforms.',
    experienceLabel: 'professional experience',
    portrait: {
      src: 'assets/pic.png',
      alt: 'Portrait of Vidyaviha Peri'
    },
    links: {
      linkedin: 'https://www.linkedin.com/in/vidyaviha-p-27b215b1/',
      email: 'mailto:vidyavihaperi@gmail.com',
      recommendations: 'https://www.linkedin.com/in/vidyaviha-p-27b215b1/details/recommendations/'
    }
  },
  actions: {
    viewLinkedIn: 'View LinkedIn',
    email: 'Email me',
    recommendations: 'View recommendations'
  },
  navigation: {
    ariaLabel: 'Primary navigation',
    homeAriaLabel: 'Vidyaviha Peri, home',
    items: [
      { label: 'Home', route: '/home' },
      { label: 'About', route: '/about' },
      { label: 'Expertise', route: '/expertise' },
      { label: 'Experience', route: '/experience' },
      { label: 'Education', route: '/education' },
      { label: 'Recommendations', route: '/recommendations' },
      { label: 'Contact', route: '/contact' }
    ]
  },
  about: {
    id: 'about',
    eyebrow: 'About',
    heading: 'From user interface to enterprise backend.',
    paragraphs: [
      'As a software developer, I work across the front end and backend of applications. My work has included Angular, React, React Native, NgRx, JavaScript, TypeScript, Java, Spring Boot, RESTful web services, and enterprise databases.',
      'I have contributed to solutions across transportation, insurance, healthcare, and retail, with attention to usability, cross-browser compatibility, responsive behavior, and maintainable integration patterns.'
    ]
  },
  expertise: {
    id: 'expertise',
    eyebrow: 'Technical profile',
    heading: 'Skills and tools',
    groups: [
      { label: 'Frontend', items: ['Angular', 'React', 'React Native', 'NgRx', 'TypeScript', 'JavaScript'] },
      { label: 'Backend', items: ['Java', 'Spring', 'Spring Boot', 'RESTful APIs', 'JAX-RS', 'JAX-WS'] },
      { label: 'Data', items: ['Oracle', 'MySQL', 'DB2', 'Hibernate'] },
      { label: 'Platform', items: ['Git', 'GitHub', 'Jenkins', 'NPM', 'WebSphere', 'Apache Tomcat'] }
    ]
  },
  experience: {
    id: 'experience',
    eyebrow: 'Career',
    heading: 'Professional experience',
    roles: [
      {
        company: 'Fidelity Investments LLC',
        role: 'Frontend Developer',
        period: 'Sep 2024 - Present',
        startMonth: '2024-09',
        endMonth: null,
        highlights: [
          'Build Angular dashboard features for fee-engine and executive-services applications.',
          'Integrate frontend workflows with SOAP and REST services and write Jest unit tests.'
        ]
      },
      {
        company: 'CBTS (Client: CVS Health)',
        role: 'Frontend Developer',
        period: 'May 2021 - Sep 2024',
        startMonth: '2021-05',
        endMonth: '2024-09',
        highlights: [
          'Developed enterprise single-page applications with Angular, AngularJS, and NgRx.',
          'Supported modular dashboard delivery, automated tests, CI/CD, and production releases.'
        ]
      },
      {
        company: 'Accenture (Client: Health Care Service Corporation)',
        role: 'Full-Stack Developer',
        period: 'Jul 2020 - Apr 2021',
        startMonth: '2020-07',
        endMonth: '2021-04',
        highlights: [
          'Delivered enhancements for legacy healthcare applications.',
          'Implemented asynchronous integrations using RabbitMQ and ActiveMQ.'
        ]
      },
      {
        company: 'Aptonet (Client: Norfolk Southern Corporation)',
        role: 'Frontend Developer',
        period: 'Dec 2019 - Jun 2020',
        startMonth: '2019-12',
        endMonth: '2020-06',
        highlights: [
          'Helped migrate legacy applications to Angular single-page applications.',
          'Delivered dashboard features and partnered with backend developers on API design.'
        ]
      },
      {
        company: 'V-Soft Technologies (Client: Kentucky Farm Bureau)',
        role: 'Full-Stack Developer',
        period: 'May 2019 - Sep 2019',
        startMonth: '2019-05',
        endMonth: '2019-09',
        highlights: [
          'Designed, developed, tested, and delivered single-page application features.',
          'Contributed functional modules in an Agile team.'
        ]
      },
      {
        company: 'Optech (Client: Blue Cross Blue Shield of Michigan)',
        role: 'Application Developer',
        period: 'Nov 2018 - Mar 2019',
        startMonth: '2018-11',
        endMonth: '2019-03',
        highlights: [
          'Contributed to a digital-authentication team and first-time enrollment experiences.',
          'Developed accessible frontend features using HTML, CSS, and Sass.'
        ]
      },
      {
        company: 'Sell Globally',
        role: 'Java Developer',
        period: 'Jul 2015 - Jul 2016',
        startMonth: '2015-07',
        endMonth: '2016-07',
        highlights: [
          'Built a web application using JSP, JavaScript, Java, and Hibernate.',
          'Implemented web services and deployed the application to Apache Tomcat.'
        ]
      }
    ]
  },
  education: {
    id: 'education',
    eyebrow: 'Education',
    heading: 'Academic foundation',
    entries: [
      { degree: 'Master of Science', field: 'Computer Science', institution: 'Oklahoma Christian University', period: 'Aug 2016 - May 2018' },
      { degree: 'Engineer’s Degree', field: 'Computer Science', institution: 'Jawaharlal Nehru Technological University', period: '2012 - 2016' }
    ]
  },
  recommendations: {
    id: 'recommendations',
    eyebrow: 'LinkedIn',
    heading: 'Recommendations',
    description: 'Professional recommendations are available on my LinkedIn profile.'
  },
  contact: {
    id: 'contact',
    eyebrow: 'Contact',
    heading: 'Let’s talk about what’s next.',
    description: 'Send a note using the form, or reach out through LinkedIn or email.',
    submitLabel: 'Send message',
    sendingLabel: 'Sending…',
    successMessage: 'Thanks for reaching out. Your message has been sent.',
    errorMessage: 'Your message could not be sent right now. Please try again or email me directly.',
    fields: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      website: 'Website'
    },
    links: {
      email: 'Email',
      linkedin: 'LinkedIn'
    },
    validation: {
      required: 'This field is required.',
      invalidEmail: 'Enter a valid email address.',
      messageTooShort: 'Please enter at least 10 characters.'
    }
  },
  footer: {
    subtitle: 'Software Engineer · Frisco, Texas',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vidyaviha-p-27b215b1/', external: true },
      { label: 'Email', href: 'mailto:vidyavihaperi@gmail.com', external: false }
    ]
  }
} as const;