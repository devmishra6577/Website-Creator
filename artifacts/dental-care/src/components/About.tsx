import React from "react";
import { motion } from "framer-motion";
import dentistImg from "@assets/dentist-patient.png";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-multiply" />
              <img
                src={dentistImg}
                alt="Friendly dentist with patient"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 max-w-[200px]">
              <div className="text-4xl font-bold text-primary mb-1">15+</div>
              <div className="text-sm text-slate-600 dark:text-slate-300 font-medium">Years of Experience in Dental Care</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              A Heritage of Healthy Smiles in Rudrapur
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              At Dental Care Centre, we believe that a healthy smile is the foundation of overall well-being. Located in the heart of Rudrapur, we've built our practice on trust, rigorous hygiene standards, and a commitment to patient comfort.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Our clinic is equipped with state-of-the-art dental technology to ensure precise diagnostics and pain-free treatments. Whether it's a routine checkup or complex restorative work, we treat every patient like family.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10k+</div>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-400">Happy Patients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-400">Sterilization Assured</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
