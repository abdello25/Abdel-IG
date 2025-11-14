
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2">
            <div className="relative">
              <img
                src="https://picsum.photos/seed/abdel-ig/600/700"
                alt="AbdeL IG"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-indigo-500 rounded-2xl -z-10 transform translate-x-4 translate-y-4"></div>
            </div>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Visionary Educator,</span> Lifelong Learner
            </h2>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Welcome to my digital realm! I'm AbdeL IG, a visionary Applied Linguistics Lecturer and TESOL Course Facilitator with an unwavering commitment to revolutionizing language education through innovation and excellence.
            </p>
            <p className="text-gray-400 mb-4 leading-relaxed">
              With over 15 years of experience, my passion is empowering learners to master English and effective communication. I embrace AI and technology as powerful tools to enhance education, integrating digital platforms and Gen-AI to make learning more dynamic, personalized, and extraordinarily effective.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My mission transcends traditional boundaries—bridging the gap between time-tested pedagogical methods and cutting-edge technological innovations to shape the future of education. For me, teaching is about building confidence, critical thinking, and lifelong learning skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
