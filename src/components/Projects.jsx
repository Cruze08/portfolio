import { Server, LayoutTemplate, BriefcaseBusiness, Receipt, Database, LineChart } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "eGovernance Project for MP",
      description: "Implemented custom apps, reports, and dashboards to improve data visibility and support decision-making for government operations. Integrated third-party services for citizen service delivery.",
      icon: <BriefcaseBusiness className="text-primary w-6 h-6" />,
      tech: ["ERPNext", "Frappe", "Python", "Integrations"],
    },
    {
      id: 2,
      title: "Amba Garments & Auto Sales ERP",
      description: "Implemented and customized end-to-end ERPNext systems to streamline operations across production, inventory, purchase, and sales, enhancing visibility of stock movement.",
      icon: <Server className="text-primary w-6 h-6" />,
      tech: ["ERPNext", "Automation", "Workflows", "Reports"],
    },
    {
      id: 3,
      title: "Khidki (Q&A Web Platform)",
      description: "Developed and deployed a Q&A platform inspired by Stack Overflow, enabling users to ask questions, provide answers, and engage in community-driven discussions.",
      icon: <LayoutTemplate className="text-primary w-6 h-6" />,
      tech: ["Django", "Python", "JavaScript", "HTML/CSS"],
    },
    {
      id: 4,
      title: "House Sales Price Prediction",
      description: "Built a data science project to predict house prices using historical sales data from King County, USA. Performed exploratory data analysis and feature engineering.",
      icon: <Database className="text-primary w-6 h-6" />,
      tech: ["Python", "Pandas", "Scikit-Learn", "NumPy"],
    },
    {
      id: 5,
      title: "Tesla Stock Data Visualization",
      description: "Developed a data analysis project to extract, process, and visualize Tesla's historical stock prices and revenue trends to identify industry patterns.",
      icon: <LineChart className="text-primary w-6 h-6" />,
      tech: ["Python", "Pandas", "Matplotlib", "Jupyter"],
    }
  ];

  return (
    <section id="projects" className="section-container bg-bgLight">
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-4">Featured Projects</h2>
        <div className="w-16 h-1 bg-primary rounded mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A selection of professional and personal projects highlighting expertise in ERP systems, full-stack development, and data analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="card group hover:-translate-y-1 transition-transform duration-300 border-t-4 border-t-transparent hover:border-t-primary flex flex-col h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {project.icon}
              </div>
              <h3 className="text-xl font-bold text-dark flex-1 leading-tight">{project.title}</h3>
            </div>
            
            <p className="text-gray-600 mb-6 text-sm md:text-base pr-4 flex-1">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 mt-auto">
              {project.tech.map((tech, index) => (
                <span key={index} className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
