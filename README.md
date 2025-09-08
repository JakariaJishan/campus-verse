# CampusVerse - Inter-College Event & Competition Hub

CampusVerse is a comprehensive platform that connects students from colleges worldwide through events, competitions, and networking opportunities. It's the "Olympics of Colleges" where students can showcase their talent, compete with peers, and build meaningful connections.

## 🌟 Features

### Core Platform
- **Inter-College Competitions**: Sports, cultural, technical, and academic competitions
- **Club Ecosystem**: Digital profiles for clubs and societies across colleges
- **Event Discovery**: Centralized event calendar with easy registration
- **Gamification**: Points, badges, achievements, and leaderboards
- **Networking**: In-app messaging and collaboration features
- **Talent Showcase**: Student portfolios and achievement tracking

### Competition Categories
- **Technical**: Hackathons, coding contests, robotics competitions
- **Sports**: Football, cricket, athletics, eSports tournaments
- **Cultural**: Dance, drama, music, art competitions
- **Academic**: Debates, quizzes, research presentations
- **Social**: Community events and meetups

### User Roles
- **Students**: Participate in events and competitions
- **Club Admins**: Manage club activities and events
- **College Admins**: Oversee college-wide activities
- **Super Admins**: Platform-wide management

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd campusverse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update the following variables in `.env.local`:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/campusverse"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   GITHUB_CLIENT_ID="your-github-client-id"
   GITHUB_CLIENT_SECRET="your-github-client-secret"
   ```

4. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with OAuth providers
- **Deployment**: Vercel (recommended)

## 📱 Mobile-First Design

CampusVerse is built with a mobile-first approach, ensuring optimal experience across all devices:
- Responsive design for phones, tablets, and desktops
- Touch-friendly interface elements
- Optimized performance for mobile networks
- Progressive Web App (PWA) capabilities

## 🎯 Key Pages

- **Homepage**: Landing page with platform overview
- **Dashboard**: Personal dashboard with stats and quick actions
- **Events**: Discover and register for events
- **Competitions**: Join competitions and view leaderboards
- **Achievements**: Track progress and unlock badges
- **Messages**: Connect with other students
- **Admin**: Platform management (admin users only)

## 🔧 API Endpoints

- `GET/POST /api/events` - Event management
- `GET/POST /api/competitions` - Competition management
- `GET/POST /api/users` - User management
- `GET/POST /api/colleges` - College management
- `POST /api/auth/register` - User registration

## 🎨 Design System

CampusVerse uses a comprehensive design system with:
- Consistent color palette (blue and purple gradients)
- Typography scale with Inter font
- Component library with Radix UI
- Responsive grid system
- Accessibility-first approach

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- **Netlify**: Static site deployment
- **Railway**: Full-stack deployment with database
- **DigitalOcean**: VPS deployment

## 📊 Database Schema

The platform uses a comprehensive database schema with:
- Users and authentication
- Colleges and clubs
- Events and competitions
- Achievements and points
- Messages and notifications
- Leaderboards and rankings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Roadmap

- [ ] Real-time notifications
- [ ] Video calling integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] AI-powered event recommendations
- [ ] Integration with learning management systems
- [ ] Corporate partnership features
- [ ] Global expansion features

## 📞 Support

For support, email support@campusverse.com or join our Discord community.

## 🌟 Acknowledgments

- Built with ❤️ for the global student community
- Inspired by the need for better inter-college collaboration
- Powered by modern web technologies and best practices

---

**CampusVerse** - Where students compete, connect, and grow together! 🎓🏆
