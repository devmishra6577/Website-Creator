import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImg from "@assets/hero-clinic.png";

export default function Hero() {
  const scrollToAppointment = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector("#appointment");
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent dark:from-slate-950 dark:via-slate-950/90 dark:to-transparent z-10" />
        <img
          src={heroImg}
          alt="Modern Dental Clinic Reception"
          className="h-full w-full object-cover object-right md:object-center"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-6">
              Welcome to Dental Care Centre
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
              Your Smile, <br className="hidden md:block" />
              <span className="text-primary">Our Priority.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-xl leading-relaxed">
              Experience world-class dental care in Rudrapur. We combine advanced technology with a compassionate approach to give you the healthy, beautiful smile you deserve.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={scrollToAppointment} className="font-semibold text-base px-8 h-14 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Book Appointment
              </Button>
              <Button size="lg" variant="outline" asChild className="font-semibold text-base px-8 h-14 bg-white/50 backdrop-blur-sm border-2 hover:bg-white dark:bg-slate-900/50 dark:hover:bg-slate-900">
                <a href="tel:+918272070801">Call Now: +91 8272070801</a>
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                <span>Expert Doctors</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                <span>Modern Tech</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                <span>Pain-free Care</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
