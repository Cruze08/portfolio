import { CheckCircle2 } from 'lucide-react';

const Skills = () => {
  const skillsList = [
    "ERPNext",
    "Frappe Framework",
    "Python",
    "Django",
    "JavaScript",
    "HTML & CSS",
    "SQL & Databases",
    "Pandas & NumPy",
    "Scikit-learn",
    "REST API"
  ];

  return (
    <section id="skills" className="section-container bg-white">
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-4">Technical Skills</h2>
        <div className="w-16 h-1 bg-primary rounded mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          A comprehensive toolkit spanning ERP architecture, full-stack web development, and data science.
        </p>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skillsList.map((skill, index) => (
            <div 
              key={index}
              className="px-6 py-4 bg-bgLight rounded-full border border-gray-100 flex items-center gap-3 hover:border-primary hover:shadow-sm transition-all duration-300 cursor-default"
            >
              <CheckCircle2 className="text-accent w-5 h-5" />
              <span className="font-medium text-dark">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
