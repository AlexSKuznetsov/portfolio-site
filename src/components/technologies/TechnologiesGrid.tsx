import Popover from './Popover';
import {
  siJavascript,
  siTypescript,
  siReact,
  siTailwindcss,
  siPostgresql,
  siGo,
  siAstro,
  siNextdotjs,
  siGraphql,
  siRedis,
  siThreedotjs,
  siAmazon
} from 'simple-icons/icons';

interface Technology {
  name: string;
  icon: { path: string; hex: string };
  category: 'frontend' | 'backend' | 'tools';
  business: string;
}

const technologies: Technology[] = [
  {
    name: 'JavaScript',
    icon: siJavascript,
    category: 'frontend',
    business: 'The core language of the web, enabling interactive, dynamic user experiences that drive engagement and conversions.'
  },
  {
    name: 'TypeScript',
    icon: siTypescript,
    category: 'frontend',
    business: 'Adds type safety to JavaScript, reducing bugs and improving maintainability for complex business applications.'
  },
  {
    name: 'React',
    icon: siReact,
    category: 'frontend',
    business: 'A leading UI library for building fast, responsive interfaces, ensuring a seamless customer journey.'
  },
  {
    name: 'Next.js',
    icon: siNextdotjs,
    category: 'frontend',
    business: 'A React framework for server-side rendering and static sites, boosting SEO and performance for marketing and content-driven businesses.'
  },
  {
    name: 'Three.js',
    icon: siThreedotjs,
    category: 'frontend',
    business: 'Powers advanced 3D graphics in browsers, ideal for immersive product demos, configurators, and interactive storytelling.'
  },
  {
    name: 'GraphQL',
    icon: siGraphql,
    category: 'frontend',
    business: 'Modern API technology, allowing flexible, efficient data fetching—perfect for scalable, personalized digital products.'
  },
  {
    name: 'Tailwind CSS',
    icon: siTailwindcss,
    category: 'frontend',
    business: 'Utility-first CSS framework for rapid, consistent UI development, keeping your brand’s look polished and adaptable.'
  },
  {
    name: 'Astro',
    icon: siAstro,
    category: 'frontend',
    business: 'Modern static site builder focused on speed and simplicity, delivering blazing-fast landing pages and blogs.'
  },
  {
    name: 'Go',
    icon: siGo,
    category: 'backend',
    business: 'High-performance backend language, ideal for scalable, reliable business services and APIs.'
  },
  {
    name: 'PostgreSQL',
    icon: siPostgresql,
    category: 'backend',
    business: 'Advanced open-source database, ensuring your business data is secure, reliable, and scalable.'
  },
  {
    name: 'Redis',
    icon: siRedis,
    category: 'backend',
    business: 'In-memory data store for caching and real-time analytics, powering fast, responsive user experiences.'
  },
  {
    name: 'AWS',
    icon: siAmazon,
    category: 'tools',
    business: 'Industry-leading cloud provider, offering scalable infrastructure, security, and global reach for your business.'
  }
];

const categories = ['frontend', 'backend', 'tools'] as const;
const categoryTitles = {
  frontend: 'Frontend Development',
  backend: 'Backend Development',
  tools: 'Tools & Development'
};

export default function TechnologiesComponent() {
  return (
    <section className="my-20 max-w-5xl mx-auto px-4 sm:px-6">
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 mb-10 text-center">My tech stack</h2>
      
      <div className="space-y-10">
        {categories.map(category => {
          const categoryTechs = technologies.filter(tech => tech.category === category);
          return categoryTechs.length > 0 && (
            <div key={category} className="bg-slate-900/40 border border-slate-700/40 rounded-2xl p-6 sm:p-8 backdrop-blur supports-[backdrop-filter]:bg-slate-900/30 transition hover:border-slate-600/50 hover:ring-1 hover:ring-slate-500/20">
              <div className="flex items-center gap-3 mb-5">
                <h3 className="text-lg sm:text-xl font-semibold text-slate-100 tracking-tight">{categoryTitles[category]}</h3>
                <div className="h-px flex-grow bg-slate-700/30"></div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
                {categoryTechs.map((tech) => {
                  const Icon = tech.icon;
                  const isDarkIcon = Icon.hex?.toLowerCase?.() === '000000';
                  const iconColor = isDarkIcon ? '#E5E7EB' : `#${Icon.hex}`; // slate-200 for dark icons
                  const tileBgClasses = isDarkIcon
                    ? 'bg-slate-800/70 border-slate-700/50'
                    : 'bg-slate-900/60 border-slate-700/40';
                  return (
                    <div key={tech.name} className="group relative flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/40">
  <Popover text={tech.business}>
    <div className={`w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center ${tileBgClasses} border rounded-xl p-3 transition-all duration-200 hover:-translate-y-1 hover:brightness-110 hover:shadow-lg hover:shadow-slate-900/30 hover:border-slate-600/50 focus-within:ring-2 focus-within:ring-slate-400/30`}>
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className={"w-9 h-9 sm:w-10 sm:h-10 text-slate-200"}
        style={{ color: iconColor }}
        fill="currentColor"
      >
        <path d={Icon.path} />
      </svg>
    </div>
  </Popover>
  <span className="mt-2.5 text-sm font-medium text-slate-300 text-center transition-colors group-hover:text-slate-100">{tech.name}</span>
</div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
