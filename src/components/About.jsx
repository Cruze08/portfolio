import { Settings, Database, Cpu } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Settings className="text-primary w-6 h-6" />,
      title: "ERP Customization",
      description: "Tailoring standard ERPNext modules to tightly fit unique business processes and industry requirements."
    },
    {
      icon: <Database className="text-primary w-6 h-6" />,
      title: "Backend Logic",
      description: "Developing robust server scripts, custom apps, and API integrations within the Frappe ecosystem."
    },
    {
      icon: <Cpu className="text-primary w-6 h-6" />,
      title: "Workflow Automation",
      description: "Eliminating manual data entry by orchestrating seamless data flows between different docTypes."
    }
  ];

  return (
    <section id="about" className="section-container bg-white">
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-4">About Me</h2>
        <div className="w-16 h-1 bg-primary rounded mx-auto md:mx-0"></div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            I am a specialized developer focusing purely on business solutions. Using the Frappe Framework and ERPNext, I transform complex business requirements into sleek, automated systems.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Instead of just writing code, my objective is to deeply understand standard operating procedures (SOPs) and streamline them. Whether it is dynamic tax calculations, custom web forms, or intricate inventory automations, I build scalable logic that saves hours of manual work.
          </p>
          <p className="text-gray-600 leading-relaxed">
            I believe that a truly successful ERP implementation isn't just about setting it up—it's about writing the precise custom logic necessary to adapt the software perfectly to the people using it.
          </p>
        </div>
        
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {highlights.map((item, index) => (
            <div key={index} className="card flex flex-col items-start gap-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-dark mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
