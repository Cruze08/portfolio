import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 bg-bgLight min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-primary font-medium text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Available for new projects
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-dark leading-tight mb-4 tracking-tight">
              Hi, I'm <span className="text-primary">Ankit Malviya</span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl font-medium text-gray-600 mb-6 font-heading flex items-center justify-center md:justify-start gap-2">
              ERPNext & Frappe Developer
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Building scalable ERP solutions with real-world impact. I specialize in backend logic, automation, and customizing business workflows to drive efficiency.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#projects" className="btn-primary group flex items-center justify-center gap-2">
                View Projects 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-6 py-3 rounded text-dark bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors font-medium flex items-center justify-center">
                Contact Me
              </a>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-md hidden lg:block">
            {/* Developer Illustration / Code Snippet Decorative Element */}
            <div className="bg-dark rounded-xl shadow-2xl p-6 relative transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-accent"></div>
              </div>
              <pre className="text-sm font-mono text-gray-300 overflow-x-hidden">
                <code className="block mb-2"><span className="text-purple-400">class</span> <span className="text-yellow-300">Developer</span>:</code>
                <code className="block pl-4 mb-2"><span className="text-blue-400">def</span> <span className="text-yellow-300">__init__</span>(self):</code>
                <code className="block pl-8 mb-1">self.name = <span className="text-green-300">"Ankit Malviya"</span></code>
                <code className="block pl-8 mb-1">self.role = <span className="text-green-300">"ERPNext Expert"</span></code>
                <code className="block pl-8 mb-2">self.skills = [<span className="text-green-300">"Frappe"</span>, <span className="text-green-300">"Python"</span>, <span className="text-green-300">"JS"</span>]</code>
                <code className="block pl-4 mb-2"><span className="text-blue-400">def</span> <span className="text-yellow-300">build_solution</span>(self, problem):</code>
                <code className="block pl-8 text-gray-500"># Automate business workflows</code>
                <code className="block pl-8"><span className="text-purple-400">return</span> self.deploy_erpnext(problem)</code>
              </pre>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
