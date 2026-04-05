import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Microscope, IndianRupee, HeartHandshake, ClockAlert } from "lucide-react";

const features = [
  {
    title: "Experienced Dentist",
    description: "Highly qualified professionals dedicated to delivering the best outcomes.",
    icon: ShieldCheck,
  },
  {
    title: "Advanced Technology",
    description: "Modern equipment for precise diagnostics and minimally invasive treatments.",
    icon: Microscope,
  },
  {
    title: "Affordable Pricing",
    description: "Transparent costs with flexible payment options for accessible care.",
    icon: IndianRupee,
  },
  {
    title: "Friendly Environment",
    description: "A calming clinic atmosphere designed to reduce dental anxiety.",
    icon: HeartHandshake,
  },
  {
    title: "Emergency Care",
    description: "Prompt attention for toothaches, trauma, and urgent dental needs.",
    icon: ClockAlert,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                Why Patients Trust Us With Their Smiles
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                Choosing the right dentist is crucial for your long-term oral health. At Dental Care Centre, we go above and beyond to ensure every visit is comfortable, transparent, and effective.
              </p>
              
              <div className="space-y-8">
                {features.slice(0, 3).map((feature, index) => (
                  <motion.div 
                    key={feature.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 mt-1 w-12 h-12 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-8 md:p-12 rounded-3xl border border-slate-100 dark:border-slate-800">
               <div className="space-y-8">
                {features.slice(3).map((feature, index) => (
                  <motion.div 
                    key={feature.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (index + 3) * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 mt-1 w-12 h-12 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
