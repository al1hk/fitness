import React, { useState } from 'react';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted', formData);
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
       {/* Hero Map Placeholder */}
       <div className="h-[500px] w-full bg-dark-lighter relative overflow-hidden group">
          <AnimatedBackground variant="grid" />
          <div className="absolute inset-0 bg-neutral-900 opacity-60"></div>
          <div className="absolute inset-0 flex items-center justify-center relative z-10">
             <div className="text-center animate-float">
                <MapPin size={64} className="text-primary mx-auto mb-6" />
                <h3 className="text-white font-display text-4xl uppercase font-bold italic">Locate Us</h3>
                <p className="text-gray-400 mt-2 tracking-widest uppercase">123 Iron Street, Muscle District, NY</p>
             </div>
          </div>
       </div>

       <div className="container mx-auto px-6 py-24 relative overflow-hidden">
         <AnimatedBackground variant="blobs" />
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
           
           {/* Contact Info */}
           <ScrollReveal>
             <h4 className="text-primary font-bold uppercase tracking-[0.2em] mb-4">Get In Touch</h4>
             <h2 className="text-5xl md:text-6xl font-display font-black text-gray-900 dark:text-white uppercase mb-10 italic">We are here to help</h2>
             <p className="text-gray-600 dark:text-gray-400 mb-12 leading-relaxed text-lg">
               Have questions about memberships, personal training, or our classes? Drop us a line or visit us during staffed hours.
             </p>

             <div className="space-y-10">
               <div className="flex items-start gap-8 group">
                 <div className="w-16 h-16 bg-gray-100 dark:bg-dark-lighter border border-gray-200 dark:border-white/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 rounded-lg">
                   <Phone size={32} />
                 </div>
                 <div>
                   <h3 className="text-gray-900 dark:text-white font-display font-bold uppercase text-xl mb-2">Phone</h3>
                   <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
                   <p className="text-gray-600 dark:text-gray-400">+1 (555) 987-6543</p>
                 </div>
               </div>

               <div className="flex items-start gap-8 group">
                 <div className="w-16 h-16 bg-gray-100 dark:bg-dark-lighter border border-gray-200 dark:border-white/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 rounded-lg">
                   <Mail size={32} />
                 </div>
                 <div>
                   <h3 className="text-gray-900 dark:text-white font-display font-bold uppercase text-xl mb-2">Email</h3>
                   <p className="text-gray-600 dark:text-gray-400">info@x1fitness.com</p>
                   <p className="text-gray-600 dark:text-gray-400">support@x1fitness.com</p>
                 </div>
               </div>

               <div className="flex items-start gap-8 group">
                 <div className="w-16 h-16 bg-gray-100 dark:bg-dark-lighter border border-gray-200 dark:border-white/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 rounded-lg">
                   <Clock size={32} />
                 </div>
                 <div>
                   <h3 className="text-gray-900 dark:text-white font-display font-bold uppercase text-xl mb-2">Opening Hours</h3>
                   <p className="text-gray-600 dark:text-gray-400">Mon - Fri: 5:00 AM - 11:00 PM</p>
                   <p className="text-gray-600 dark:text-gray-400">Sat - Sun: 7:00 AM - 9:00 PM</p>
                 </div>
               </div>
             </div>
           </ScrollReveal>

           {/* Contact Form */}
           <ScrollReveal delay={200}>
             <div className="bg-gray-50 dark:bg-dark-lighter p-10 md:p-14 border border-gray-200 dark:border-white/5 relative overflow-hidden rounded-xl shadow-lg dark:shadow-none">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
               <h3 className="text-3xl font-display font-bold text-gray-900 dark:text-white uppercase mb-8 italic">Send a Message</h3>
               <form onSubmit={handleSubmit} className="space-y-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div>
                     <label htmlFor="name" className="block text-gray-500 text-xs uppercase font-bold tracking-widest mb-3">Name</label>
                     <input 
                       type="text" 
                       id="name"
                       name="name" 
                       value={formData.name}
                       onChange={handleChange}
                       required
                       className="w-full bg-white dark:bg-black border-b-2 border-gray-300 dark:border-white/10 text-gray-900 dark:text-white p-4 focus:border-primary focus:outline-none transition-colors placeholder-gray-400 dark:placeholder-gray-700"
                       placeholder="JOHN DOE"
                     />
                   </div>
                   <div>
                     <label htmlFor="email" className="block text-gray-500 text-xs uppercase font-bold tracking-widest mb-3">Email</label>
                     <input 
                       type="email" 
                       id="email"
                       name="email" 
                       value={formData.email}
                       onChange={handleChange}
                       required
                       className="w-full bg-white dark:bg-black border-b-2 border-gray-300 dark:border-white/10 text-gray-900 dark:text-white p-4 focus:border-primary focus:outline-none transition-colors placeholder-gray-400 dark:placeholder-gray-700"
                       placeholder="JOHN@EXAMPLE.COM"
                     />
                   </div>
                 </div>

                 <div>
                   <label htmlFor="subject" className="block text-gray-500 text-xs uppercase font-bold tracking-widest mb-3">Subject</label>
                   <select 
                     id="subject"
                     name="subject"
                     value={formData.subject}
                     onChange={handleChange}
                     className="w-full bg-white dark:bg-black border-b-2 border-gray-300 dark:border-white/10 text-gray-900 dark:text-white p-4 focus:border-primary focus:outline-none transition-colors appearance-none"
                   >
                     <option value="">SELECT A TOPIC</option>
                     <option value="membership">Membership Inquiry</option>
                     <option value="training">Personal Training</option>
                     <option value="other">Other</option>
                   </select>
                 </div>

                 <div>
                   <label htmlFor="message" className="block text-gray-500 text-xs uppercase font-bold tracking-widest mb-3">Message</label>
                   <textarea 
                     id="message"
                     name="message" 
                     value={formData.message}
                     onChange={handleChange}
                     required
                     rows={5}
                     className="w-full bg-white dark:bg-black border-b-2 border-gray-300 dark:border-white/10 text-gray-900 dark:text-white p-4 focus:border-primary focus:outline-none transition-colors placeholder-gray-400 dark:placeholder-gray-700 resize-none"
                     placeholder="HOW CAN WE HELP YOU?"
                   ></textarea>
                 </div>

                 <Button type="submit" variant="primary" fullWidth>Send Message</Button>
               </form>
             </div>
           </ScrollReveal>

         </div>
       </div>
    </div>
  );
};

export default Contact;