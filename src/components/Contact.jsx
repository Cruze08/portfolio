import { Mail, GitBranch, BriefcaseBusiness, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-dark text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">

          <div className="text-center md:text-left md:max-w-md">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Let's Work Together</h2>
            <div className="w-16 h-1 bg-primary rounded mx-auto md:mx-0 mb-6"></div>
            <p className="text-gray-400 leading-relaxed mb-8">
              Whether you need a custom Frappe application from scratch or want to optimize your existing ERPNext instance, I'm available for freelance projects and full-time opportunities.
            </p>
            <a href="mailto:ankit.m0720@gmail.com?subject=Portfolio%20Inquiry%20-%20ERPNext%20Development&body=Hi%20Ankit,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20potential%20project%20or%20opportunity%20with%20you.%0D%0A%0D%0ALooking%20forward%20to%20connecting!" className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded font-medium transition-colors">
              <Mail className="w-5 h-5" />
              Get In Touch
            </a>
          </div>

          <div className="flex flex-col gap-6 w-full md:max-w-xs">
            <h3 className="text-xl font-heading font-bold mb-2 text-center md:text-left">Connect</h3>

            <a href="https://github.com/Cruze08" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-4 bg-gray-800/50 hover:bg-gray-800 rounded-lg border border-gray-700 hover:border-gray-600 transition-all">
              <div className="flex items-center gap-3">
                <GitBranch className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                <span className="font-medium text-gray-300 group-hover:text-white transition-colors">GitHub</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors" />
            </a>

            <a href="https://www.linkedin.com/in/ankit-malviya-1390b7248" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-4 bg-gray-800/50 hover:bg-gray-800 rounded-lg border border-gray-700 hover:border-gray-600 transition-all">
              <div className="flex items-center gap-3">
                <BriefcaseBusiness className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                <span className="font-medium text-gray-300 group-hover:text-white transition-colors">LinkedIn</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors" />
            </a>

            <a href="mailto:ankit.m0720@gmail.com?subject=Portfolio%20Inquiry%20-%20ERPNext%20Development&body=Hi%20Ankit,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20potential%20project%20or%20opportunity%20with%20you.%0D%0A%0D%0ALooking%20forward%20to%20connecting!" className="group flex items-center justify-between p-4 bg-gray-800/50 hover:bg-gray-800 rounded-lg border border-gray-700 hover:border-gray-600 transition-all">
              <div className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                <span className="font-medium text-gray-300 group-hover:text-white transition-colors">Email</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors" />
            </a>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Ankit Malviya. All rights reserved.</p>
          <p className="flex items-center gap-1">Built with React & <span className="text-red-500">♥</span></p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
