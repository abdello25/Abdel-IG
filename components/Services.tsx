
import React from 'react';
import { BrainCircuitIcon, CodeIcon, MessageCircleIcon, BriefcaseIcon, StarIcon, BookOpenIcon } from './icons';

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
}

const servicesList: Service[] = [
  {
    icon: BookOpenIcon,
    title: "Applied Linguistics & TESOL Facilitation",
    description: "Expert-led courses and workshops in modern linguistic theories and teaching methodologies.",
  },
  {
    icon: CodeIcon,
    title: "Gen-AI in Education Consulting",
    description: "Integrating cutting-edge AI tools to create dynamic, personalized, and effective learning experiences.",
  },
  {
    icon: MessageCircleIcon,
    title: "Executive Communication Coaching",
    description: "Personalized coaching for professionals to enhance leadership presence and persuasive communication.",
  },
  {
    icon: BriefcaseIcon,
    title: "Business English (ESP)",
    description: "Tailored English for Specific Purposes programs for corporate teams and individuals.",
  },
  {
    icon: StarIcon,
    title: "Personal Development Workshops",
    description: "Interactive sessions focused on building confidence, critical thinking, and lifelong learning skills.",
  },
  {
    icon: BrainCircuitIcon,
    title: "Curriculum Design & Innovation",
    description: "Developing future-ready educational curricula that blend traditional pedagogy with tech advancements.",
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="glass-card p-8 rounded-2xl transform hover:-translate-y-2 transition-transform duration-300 group">
        <div className="mb-6">
            <service.icon className="h-10 w-10 text-indigo-400 group-hover:text-pink-500 transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
        <p className="text-gray-400 leading-relaxed">{service.description}</p>
        <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-gradient-to-br from-indigo-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
    </div>
);


const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Areas of <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">
            Harnessing a unique blend of pedagogical skill and technological foresight to deliver transformative educational solutions.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
