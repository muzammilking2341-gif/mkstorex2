import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Bell, Heart, AlertCircle, HelpCircle, FileText, Phone, Edit, Users, Briefcase, ShieldCheck, Clock, MapPin, X, CheckCircle, TrendingUp, Package, Mail, Facebook, Instagram, DollarSign, ListOrdered, Home as HomeIcon } from 'lucide-react';
import { storageService } from '../services/storageService';

// --- Shared Layout Component ---
interface PageProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

const PageLayout: React.FC<PageProps> = ({ title, icon, children, actions }) => {
  const navigate = useNavigate();
  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
       <div className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex items-center gap-2">
        <span className="cursor-pointer hover:text-brand-orange transition-colors" onClick={() => navigate('/')}>Home</span>
        <span>/</span>
        <span className="text-gray-800 dark:text-gray-200 font-medium">{title}</span>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-10 min-h-[400px] transition-colors duration-300">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b dark:border-gray-700 pb-6">
           <div className="flex items-center gap-4">
             {icon && <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">{icon}</div>}
             <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">{title}</h1>
           </div>
           {actions}
        </div>
        <div className="prose max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- About Us Component ---
export const AboutUs = () => {
  const [stats, setStats] = useState({ products: 0, users: 0, orders: 1240 }); // Mock orders for demo
  
  useEffect(() => {
    const p = storageService.getProducts();
    const u = storageService.getUsers();
    setStats(prev => ({ ...prev, products: p.length, users: u.length }));
  }, []);

  const team = [
    { name: 'Muzammil Khan', role: 'Founder & CEO', color: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300' },
    { name: 'Ayesha Ali', role: 'Head of Product', color: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300' },
    { name: 'Hamza R.', role: 'Lead Engineer', color: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300' },
    { name: 'Sana Q.', role: 'Design Lead', color: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300' }
  ];

  return (
    <PageLayout title="About MK Store X" icon={<Users size={32} className="text-brand-orange"/>}>
      
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-brand-blue dark:text-blue-400 mb-4">Ultra Modern E-Commerce</h2>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            MK Store X is a premium, customer-first online storefront built for a fast, delightful shopping experience.
            We combine sleek design, fast performance, and careful attention to privacy — delivering quality products with
            modern features including wishlists, cart, affiliate buy links, and an AI-powered assistant.
          </p>
          <div className="flex gap-4">
             <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center min-w-[100px]">
                <strong className="block text-2xl font-bold text-brand-orange">{stats.products}</strong>
                <span className="text-xs uppercase text-gray-500 dark:text-gray-400 font-bold">Products</span>
             </div>
             <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center min-w-[100px]">
                <strong className="block text-2xl font-bold text-brand-blue dark:text-blue-400">{stats.users}</strong>
                <span className="text-xs uppercase text-gray-500 dark:text-gray-400 font-bold">Active Users</span>
             </div>
             <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center min-w-[100px]">
                <strong className="block text-2xl font-bold text-gray-700 dark:text-white">{stats.orders}+</strong>
                <span className="text-xs uppercase text-gray-500 dark:text-gray-400 font-bold">Orders</span>
             </div>
          </div>
        </div>
        <div className="w-full md:w-1/3">
           <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
            alt="Team" 
            className="rounded-xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500"
           />
        </div>
      </div>

      {/* Mission & Team */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
         <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
               <TrendingUp size={20} className="text-brand-orange" /> Our Mission
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
              To make premium shopping accessible and enjoyable. We prioritize security, fast UX, and transparent affiliate commerce.
              MK Store X is built to scale — modular, maintainable, and privacy-aware.
            </p>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
               <ShieldCheck size={20} className="text-brand-blue" /> Core Values
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600 dark:text-gray-300">
               <li>Customer-first design & support</li>
               <li>Performance & accessibility</li>
               <li>Privacy by default — localStorage-first approach</li>
               <li>Open for partnerships & affiliate sellers</li>
            </ul>
         </div>

         <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Meet the Team</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {team.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 border dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow bg-white dark:bg-gray-700/50">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${member.color}`}>
                        {member.name.split(' ').map(n=>n[0]).join('')}
                     </div>
                     <div>
                        <h4 className="font-bold text-sm text-gray-800 dark:text-gray-200">{member.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </PageLayout>
  );
};

// --- Careers Component ---
interface Job {
  id: string;
  title: string;
  loc: string;
  type: string;
  desc: string;
}

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  message: string;
  date: string;
}

export const Careers = () => {
  const [jobs] = useState<Job[]>([
    {id:'j1',title:'Frontend Engineer',loc:'Remote / Pakistan',type:'Full-time',desc:'Build UI, single-page apps, and components. Required: React, TypeScript, Tailwind.'},
    {id:'j2',title:'Product Designer',loc:'Hybrid',type:'Full-time',desc:'Design delightful interfaces and prototypes using Figma.'},
    {id:'j3',title:'Customer Success',loc:'Remote',type:'Part-time',desc:'Help customers and manage support inbox.'}
  ]);

  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  
  // Form State
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
     const stored = localStorage.getItem('shopgenie_applications');
     if (stored) setApplications(JSON.parse(stored));
  }, []);

  const handleApply = (e: React.FormEvent) => {
     e.preventDefault();
     if (!selectedJob) return;

     const newApp: Application = {
        id: Date.now().toString(),
        jobId: selectedJob.id,
        jobTitle: selectedJob.title,
        name: form.name,
        email: form.email,
        message: form.message,
        date: new Date().toISOString()
     };

     const updatedApps = [...applications, newApp];
     setApplications(updatedApps);
     localStorage.setItem('shopgenie_applications', JSON.stringify(updatedApps));
     
     alert('Application submitted successfully!');
     setSelectedJob(null);
     setForm({ name: '', email: '', message: '' });
  };

  return (
    <PageLayout title="Careers" icon={<Briefcase size={32} className="text-brand-blue"/>}>
      <div className="mb-8">
         <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-2">Join Our Team</h2>
         <p className="text-gray-600 dark:text-gray-300 text-sm">We hire curious, collaborative people. Below are open roles — click <strong>Apply</strong> to send your application. Applications are saved locally for demo purposes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
         {jobs.map(job => (
            <div key={job.id} className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1">
               <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-brand-orange/10 text-brand-orange rounded-lg">
                     <Briefcase size={20} />
                  </div>
                  <span className="bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-200 text-xs font-bold px-2 py-1 rounded-full">{job.type}</span>
               </div>
               <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-1">{job.title}</h3>
               <p className="text-xs text-gray-500 dark:text-gray-300 mb-4 flex items-center gap-1"><MapPin size={12}/> {job.loc}</p>
               <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 min-h-[40px]">{job.desc}</p>
               <button 
                  onClick={() => setSelectedJob(job)}
                  className="w-full bg-brand-blue text-white py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors"
               >
                  Apply Now
               </button>
            </div>
         ))}
      </div>

      {/* Applications List */}
      <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
         <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle size={18} className="text-green-500" /> Your Applications
         </h3>
         {applications.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 italic">No applications submitted yet.</p>
         ) : (
            <div className="space-y-3">
               {applications.slice().reverse().map(app => (
                  <div key={app.id} className="bg-white dark:bg-gray-700 p-3 rounded border border-gray-200 dark:border-gray-600 flex justify-between items-center text-sm">
                     <div>
                        <p className="font-bold text-gray-800 dark:text-white">{app.jobTitle}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(app.date).toLocaleDateString()} • {app.email}</p>
                     </div>
                     <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded font-bold">Pending</span>
                  </div>
               ))}
            </div>
         )}
      </div>

      {/* Apply Modal */}
      {selectedJob && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-slide-up">
               <div className="bg-brand-blue p-4 flex justify-between items-center text-white">
                  <h3 className="font-bold">Apply: {selectedJob.title}</h3>
                  <button onClick={() => setSelectedJob(null)}><X size={20} /></button>
               </div>
               <form onSubmit={handleApply} className="p-6 space-y-4">
                  <div>
                     <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Full Name</label>
                     <input required className="w-full border dark:border-gray-600 rounded p-2 text-sm dark:bg-gray-700 dark:text-white" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your Name"/>
                  </div>
                  <div>
                     <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Email</label>
                     <input required type="email" className="w-full border dark:border-gray-600 rounded p-2 text-sm dark:bg-gray-700 dark:text-white" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="email@example.com"/>
                  </div>
                  <div>
                     <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Cover Note</label>
                     <textarea required className="w-full border dark:border-gray-600 rounded p-2 text-sm dark:bg-gray-700 dark:text-white" rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Why you're a good fit..."/>
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                     <button type="button" onClick={() => setSelectedJob(null)} className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-sm">Cancel</button>
                     <button type="submit" className="px-6 py-2 bg-brand-orange text-white rounded font-bold text-sm hover:bg-orange-600">Submit Application</button>
                  </div>
               </form>
            </div>
         </div>
      )}
    </PageLayout>
  );
};

// --- Terms Component ---
export const Terms = () => (
  <PageLayout title="Terms & Conditions" icon={<FileText size={32} className="text-gray-400"/>}>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Last updated: <strong className="text-gray-800 dark:text-white">{new Date().toLocaleDateString()}</strong></p>
    
    <div className="space-y-6 text-sm">
      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">1. Introduction</h3>
         <p>Welcome to MK Store X. These Terms govern your use of our website and services. By accessing or using MK Store X you agree to be bound by these Terms.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">2. Use of the Site</h3>
         <p>You must be at least 16 years old to use the service. You agree not to misuse the site or attempt unauthorised access to our systems.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">3. Products & Affiliate Links</h3>
         <p>Some products may use affiliate "Buy Now" links that redirect to third-party sellers (e.g., Amazon, Daraz). MK Store X may earn fees from affiliate partners. We provide these links for convenience and do not guarantee third-party transactions.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">4. Orders, Payments & Refunds</h3>
         <p>MK Store X is a demo storefront. Orders and payments are simulated or redirected. Check the specific seller or affiliate page for actual purchase/payment terms. Refund policies are determined by the seller or affiliate.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">5. Limitation of Liability</h3>
         <p>To the maximum extent permitted by law, MK Store X will not be liable for indirect losses, loss of profit, or any special damages arising from your use of the site.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">6. Contact</h3>
         <p>Questions? Email <a href="mailto:muzammilling2341@gmail.com" className="text-brand-orange hover:underline">muzammilling2341@gmail.com</a></p>
      </section>
    </div>
  </PageLayout>
);

// --- Privacy Component ---
export const Privacy = () => (
  <PageLayout title="Privacy Policy" icon={<ShieldCheck size={32} className="text-brand-blue"/>}>
     <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Last updated: <strong className="text-gray-800 dark:text-white">{new Date().toLocaleDateString()}</strong></p>

     <div className="space-y-6 text-sm">
      <section className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg border border-blue-100 dark:border-blue-800">
         <h3 className="font-bold text-brand-blue dark:text-blue-400 text-lg mb-2">Summary</h3>
         <p>MK Store X stores minimal information locally on your device for demo purposes. We value your privacy and data security.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">Information We Collect</h3>
         <p>For this demo application, we store the following data in your browser's <strong>Local Storage</strong>:</p>
         <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Products, slider images, and reviews (Admin Data)</li>
            <li>Job Applications (from Careers page)</li>
            <li>Shopping Cart items and Wishlist</li>
            <li>User session details (if logged in)</li>
         </ul>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">How We Use Data</h3>
         <p>Data stored locally is used to render the storefront, persist your cart & wishlist, and manage the admin panel state. MK Store X does not transmit this demo data to external servers by default.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">Third-party Links</h3>
         <p>Affiliate "Buy Now" links redirect to third-party sellers. These sellers may collect their own data — please review their privacy policies before completing purchases.</p>
      </section>

      <section>
         <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">Your Rights</h3>
         <p>Because data is stored locally in your browser, you can clear it anytime by clearing your browser's site storage/cache. For support, contact <a href="mailto:muzammilling2341@gmail.com" className="text-brand-orange hover:underline">muzammilling2341@gmail.com</a>.</p>
      </section>
    </div>
  </PageLayout>
);

// --- Footer Link Components ---

export const HelpCenter = () => (
  <PageLayout title="Help Center" icon={<HelpCircle size={32} className="text-brand-orange"/>}>
    <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
      Welcome to the MK Store X Help Center. We’re here to make your shopping experience simple, smooth, and secure. If you ever face any issue, our support team is ready to assist you.
    </p>

    <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 border-b dark:border-gray-700 pb-2">Frequently Asked Questions</h2>
    <div className="space-y-6">
      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
        <strong className="block text-brand-blue dark:text-blue-400 mb-2 text-lg">1. How do I track my order?</strong>
        <p className="text-sm text-gray-600 dark:text-gray-300">Once your order is confirmed, you will receive a tracking link via email or SMS.</p>
      </div>
      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
        <strong className="block text-brand-blue dark:text-blue-400 mb-2 text-lg">2. What payment methods do you support?</strong>
        <p className="text-sm text-gray-600 dark:text-gray-300">We currently support debit/credit card payments, wallets, and COD (location dependent).</p>
      </div>
      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
        <strong className="block text-brand-blue dark:text-blue-400 mb-2 text-lg">3. Can I cancel my order?</strong>
        <p className="text-sm text-gray-600 dark:text-gray-300">You may cancel before the product is shipped. After that, it cannot be canceled but you may request a return after delivery.</p>
      </div>
    </div>

    <div className="mt-10 bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
      <h2 className="text-lg font-bold text-brand-blue dark:text-blue-400 mb-2">Need More Help?</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">If your question is not answered above, feel free to contact us:</p>
      <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg w-fit border border-blue-100 dark:border-blue-800 shadow-sm">
         <Mail size={18} className="text-brand-orange"/>
         <div>
           <span className="text-xs text-gray-500 dark:text-gray-400 block uppercase font-bold">Email Support</span>
           <a href="mailto:muzammilling2341@gmail.com" className="text-brand-blue dark:text-blue-400 font-bold hover:underline">muzammilling2341@gmail.com</a>
         </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 italic">Our team usually responds within 24 hours.</p>
    </div>
  </PageLayout>
);

export const HowToBuy = () => (
  <PageLayout title="How to Buy" icon={<HelpCircle size={32} className="text-brand-blue"/>}>
    <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">Buying from MK Store X is fast, easy, and secure. Follow these simple steps:</p>

    <div className="space-y-6">
      <div className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600 hover:shadow-md transition-shadow">
        <div className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-lg">1</div>
        <div>
          <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-1">Browse Products</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Explore categories or use our search bar to quickly find the product you want.</p>
        </div>
      </div>
      
      <div className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600 hover:shadow-md transition-shadow">
        <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-lg">2</div>
        <div>
          <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-1">Open Product Details</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Click on any item to view full details including images, description, pricing, and affiliate link.</p>
        </div>
      </div>

      <div className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600 hover:shadow-md transition-shadow">
        <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-lg">3</div>
        <div>
          <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-1">Buy Now</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Click the <strong>Buy Now</strong> button. You will be redirected to the affiliate partner’s official purchase page to complete your order safely.</p>
        </div>
      </div>

      <div className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600 hover:shadow-md transition-shadow">
        <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-lg">4</div>
        <div>
          <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-1">Confirm Delivery</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Once the product arrives, return to MK Store X and leave a review to help other buyers.</p>
        </div>
      </div>
    </div>

    <div className="mt-10 bg-orange-50 dark:bg-orange-900/30 p-6 rounded-xl border border-orange-100 dark:border-orange-800">
      <h3 className="font-bold text-lg text-brand-orange mb-2">Need Assistance?</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">We’re always here to guide you. Contact us at:</p>
      <a href="mailto:muzammilling2341@gmail.com" className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200 hover:text-brand-orange transition-colors">
         <Mail size={18} /> muzammilling2341@gmail.com
      </a>
    </div>
  </PageLayout>
);

export const Returns = () => (
  <PageLayout title="Returns & Refunds" icon={<AlertCircle size={32} className="text-brand-orange"/>}>
    <p className="mb-6 text-gray-600 dark:text-gray-300">Your satisfaction is our priority. If you experience any issue with your purchase, our return and refund guidelines will assist you.</p>

    <div className="grid md:grid-cols-2 gap-6 mb-8">
      <div className="bg-white dark:bg-gray-700 border-l-4 border-brand-blue p-6 rounded shadow-sm">
        <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
           <Package size={20} className="text-brand-blue"/> Return Policy
        </h3>
        <ul className="list-disc pl-5 space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <li>Returns are accepted within <span className="font-bold text-gray-800 dark:text-white">7–15 days</span> of delivery (policy depends on seller/affiliate platform).</li>
          <li>Products must be <span className="font-bold text-gray-800 dark:text-white">unused</span> and in original condition.</li>
          <li>Include all accessories, manuals, and original packaging.</li>
        </ul>
      </div>
      
      <div className="bg-white dark:bg-gray-700 border-l-4 border-brand-orange p-6 rounded shadow-sm">
        <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
           <DollarSign size={20} className="text-brand-orange"/> Refund Policy
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
           Refund processing times depend on the affiliate store you purchased from. Once they approve the return, the refund is issued automatically to your original payment method.
        </p>
      </div>
    </div>

    <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-xl border border-red-100 dark:border-red-800 mb-8">
      <h3 className="font-bold text-lg text-red-700 dark:text-red-400 mb-2">Incorrect or Damaged Product?</h3>
      <p className="text-sm text-red-600 dark:text-red-300">If your item arrives damaged or incorrect, report it immediately through the affiliate platform’s help section.</p>
    </div>

    <div className="border-t dark:border-gray-700 pt-6">
      <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-3">Contact Us</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">For help or guidance regarding returns:</p>
      <a href="mailto:muzammilling2341@gmail.com" className="inline-flex items-center gap-2 bg-brand-orange text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-600 transition-colors">
         <Mail size={16} /> muzammilling2341@gmail.com
      </a>
    </div>
  </PageLayout>
);

export const ContactUs = () => (
  <PageLayout title="Contact Us" icon={<Phone size={32} className="text-brand-blue"/>}>
    <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">We are always happy to assist you. For questions, feedback, or any issue you face, feel free to reach out.</p>

    <div className="grid md:grid-cols-2 gap-6 mb-8">
      <div className="bg-blue-50 dark:bg-blue-900/30 p-8 rounded-xl border border-blue-100 dark:border-blue-800 hover:shadow-md transition-all col-span-2">
        <h3 className="font-bold text-brand-blue dark:text-blue-400 mb-4 text-xl">Customer Support</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">For general queries, order help, and assistance.</p>
        <a href="mailto:muzammilling2341@gmail.com" className="flex items-center gap-3 font-bold text-gray-800 dark:text-gray-900 bg-white p-3 rounded border border-blue-100 dark:border-blue-800 mb-2 w-fit">
           <Mail size={20} className="text-brand-blue" /> muzammilling2341@gmail.com
        </a>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 flex items-center gap-1"><Clock size={12}/> We respond within 12–24 hours.</p>
      </div>
    </div>

    <div className="flex flex-col md:flex-row gap-8 bg-gray-50 dark:bg-gray-700/50 p-8 rounded-xl border border-gray-100 dark:border-gray-700">
      <div className="flex-1">
        <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2 text-lg"><Clock size={20} className="text-gray-500 dark:text-gray-400"/> Support Hours</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Monday – Saturday</p>
        <p className="text-lg text-brand-blue dark:text-blue-400 font-bold">10 AM – 8 PM (PKT)</p>
      </div>
      <div className="flex-1 border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-600 pt-6 md:pt-0 md:pl-8">
         <h3 className="font-bold text-gray-800 dark:text-white mb-4 text-lg">Follow Us</h3>
         <div className="flex gap-4">
            <a 
               href="https://www.facebook.com/share/1ApSZmH3Ez/" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 p-2.5 rounded-lg text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all cursor-pointer shadow-sm hover:scale-110"
            >
               <Facebook size={20} />
            </a>
            <a 
               href="https://www.instagram.com/mk.fashion36?igsh=MTFwemgyMTQxZ2lpMw==" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 p-2.5 rounded-lg text-pink-600 hover:bg-gradient-to-br hover:from-purple-600 hover:to-orange-500 hover:text-white transition-all cursor-pointer shadow-sm hover:scale-110"
            >
               <Instagram size={20} />
            </a>
            <a 
               href="https://www.tiktok.com/@mk.fashion37?_r=1&_t=ZS-920xpQ3i4LI" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 p-2.5 rounded-lg text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-pointer shadow-sm hover:scale-110"
            >
               <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
               </svg>
            </a>
         </div>
      </div>
    </div>
  </PageLayout>
);

export const Profile = () => {
   const user = storageService.getCurrentUser();
   const navigate = useNavigate();

   if (!user) {
      return (
         <PageLayout title="My Profile" icon={<User size={32} className="text-gray-400"/>}>
            <div className="text-center py-10">
               <p className="mb-4 text-gray-600 dark:text-gray-300">Please log in to view your profile.</p>
               <a href="#/login" className="bg-brand-orange text-white px-6 py-2 rounded font-bold">Log In</a>
            </div>
         </PageLayout>
      )
   }

   return (
      <PageLayout title="My Profile" icon={<User size={32} className="text-brand-blue"/>}>
         <div className="flex flex-col md:flex-row items-center gap-6 mb-8 bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
            <div className="w-20 h-20 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center text-brand-blue dark:text-blue-400 shadow-sm">
               <User size={40} />
            </div>
            <div className="text-center md:text-left">
               <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{user.name}</h3>
               <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
               <span className="inline-block mt-2 bg-brand-blue text-white text-xs px-2 py-1 rounded uppercase font-bold">{user.role}</span>
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button onClick={() => navigate('/orders')} className="p-4 border dark:border-gray-700 rounded hover:border-brand-orange hover:shadow-md transition-all text-left group bg-white dark:bg-gray-700">
               <div className="font-bold text-gray-800 dark:text-white group-hover:text-brand-orange">My Orders</div>
               <div className="text-xs text-gray-500 dark:text-gray-400">Track current and past orders</div>
            </button>
            <button onClick={() => navigate('/returns')} className="p-4 border dark:border-gray-700 rounded hover:border-brand-orange hover:shadow-md transition-all text-left group bg-white dark:bg-gray-700">
               <div className="font-bold text-gray-800 dark:text-white group-hover:text-brand-orange">My Returns</div>
               <div className="text-xs text-gray-500 dark:text-gray-400">Manage return requests</div>
            </button>
            <button onClick={() => navigate('/addresses')} className="p-4 border dark:border-gray-700 rounded hover:border-brand-orange hover:shadow-md transition-all text-left group bg-white dark:bg-gray-700">
               <div className="font-bold text-gray-800 dark:text-white group-hover:text-brand-orange">Address Book</div>
               <div className="text-xs text-gray-500 dark:text-gray-400">Save shipping addresses</div>
            </button>
            <button onClick={() => navigate('/edit-profile')} className="p-4 border dark:border-gray-700 rounded hover:border-brand-orange hover:shadow-md transition-all text-left group flex items-center justify-center gap-2 text-brand-blue dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20">
               <Edit size={18} /> Edit Profile Details
            </button>
         </div>
      </PageLayout>
   );
};

export const Wishlist = () => (
  <PageLayout title="My Wishlist" icon={<Heart size={32} className="text-red-500"/>}>
    <div className="text-center py-16 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
       <Heart size={48} className="mx-auto text-gray-300 dark:text-gray-500 mb-4" />
       <p className="text-gray-500 dark:text-gray-400 mb-6">Your wishlist is currently empty.</p>
       <a href="#/" className="text-brand-orange font-bold hover:underline">Continue Shopping</a>
    </div>
  </PageLayout>
);

export const Notifications = () => (
  <PageLayout title="Notifications" icon={<Bell size={32} className="text-brand-orange"/>}>
    <div className="space-y-4">
      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-brand-blue rounded-r shadow-sm flex gap-3">
         <div className="mt-1"><Bell size={16} className="text-brand-blue dark:text-blue-400"/></div>
         <div>
            <h4 className="font-bold text-sm text-gray-800 dark:text-white">Welcome to MK Store X!</h4>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">Thanks for joining our platform. We hope you enjoy your shopping journey.</p>
            <div className="text-[10px] text-gray-400 mt-2">Just now</div>
         </div>
      </div>
      <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border-l-4 border-brand-orange rounded-r shadow-sm flex gap-3">
         <div className="mt-1"><TrendingUp size={16} className="text-brand-orange"/></div>
         <div>
            <h4 className="font-bold text-sm text-gray-800 dark:text-white">Flash Sale Started</h4>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">Don't miss out on amazing deals happening right now on Electronics and Fashion.</p>
            <div className="text-[10px] text-gray-400 mt-2">2 hours ago</div>
         </div>
      </div>
    </div>
  </PageLayout>
);

// New Placeholder Pages
export const MyOrders = () => (
   <PageLayout title="My Orders" icon={<ListOrdered size={32} className="text-brand-blue"/>}>
      <div className="text-center py-16 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
         <ListOrdered size={48} className="mx-auto text-gray-300 dark:text-gray-500 mb-4" />
         <p className="text-gray-500 dark:text-gray-400 mb-6">You have no orders yet.</p>
         <a href="#/" className="text-brand-orange font-bold hover:underline">Start Shopping</a>
      </div>
   </PageLayout>
);

export const AddressBook = () => (
   <PageLayout title="Address Book" icon={<HomeIcon size={32} className="text-brand-orange"/>}>
       <div className="text-center py-16 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
         <HomeIcon size={48} className="mx-auto text-gray-300 dark:text-gray-500 mb-4" />
         <p className="text-gray-500 dark:text-gray-400 mb-6">You have no saved addresses.</p>
         <button className="bg-brand-blue text-white px-6 py-2 rounded font-bold">+ Add New Address</button>
      </div>
   </PageLayout>
);

export const EditProfile = () => (
   <PageLayout title="Edit Profile" icon={<Edit size={32} className="text-green-500"/>}>
      <form className="max-w-lg mx-auto space-y-4">
         <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Full Name</label>
            <input type="text" defaultValue={storageService.getCurrentUser()?.name || ''} className="w-full p-2 border dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white" />
         </div>
         <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Email</label>
            <input type="email" defaultValue={storageService.getCurrentUser()?.email || ''} className="w-full p-2 border dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white" disabled />
         </div>
         <button className="bg-brand-orange text-white px-6 py-2 rounded font-bold">Save Changes</button>
      </form>
   </PageLayout>
);
