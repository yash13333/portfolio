export const projects = [
  {
    id: 'auction-system',
    title: 'Online Auction System',
    description:
      'A real-time bidding platform with secure authentication, live price updates, and a seller/buyer dashboard for tracking active and closed auctions.',
    tags: ['React', 'Firebase', 'Tailwind CSS', 'Authentication', 'Real-time Bidding', 'Dashboard'],
    gradient: 'from-emerald-500/40 via-green-500/20 to-transparent',
    demoUrl: 'https://your-auction-demo.example.com',
    githubUrl: 'https://github.com/yourusername/online-auction-system',
    highlights: [
      'Real-time bid syncing using Firebase Realtime Database',
      'Role-based authentication for buyers and sellers',
      'Live countdown timers and instant outbid notifications',
    ],
  },
  {
    id: 'realtime-chat',
    title: 'Real-Time Chat Application',
    description:
      'A full-duplex messaging app with instant delivery, typing indicators, and persistent chat history — built for speed and reliability.',
    tags: ['React', 'Node.js', 'Socket.IO', 'Express', 'MongoDB'],
    gradient: 'from-cyan-500/40 via-teal-500/20 to-transparent',
    demoUrl: 'https://your-chat-demo.example.com',
    githubUrl: 'https://github.com/yourusername/realtime-chat-app',
    highlights: [
      'WebSocket-powered messaging with Socket.IO',
      'Persistent message history stored in MongoDB',
      'Typing indicators and online presence status',
    ],
  },
  {
    id: 'java-billing',
    title: 'Java Billing System',
    description:
      'A desktop billing management application handling inventory, invoices and customer records with full CRUD operations backed by MySQL.',
    tags: ['Java', 'MySQL', 'CRUD', 'Billing Management'],
    gradient: 'from-amber-500/40 via-orange-500/20 to-transparent',
    demoUrl: '',
    githubUrl: 'https://github.com/yourusername/java-billing-system',
    highlights: [
      'Complete CRUD operations for products and invoices',
      'Automated bill generation with tax calculations',
      'MySQL-backed persistent storage layer',
    ],
  },
]
