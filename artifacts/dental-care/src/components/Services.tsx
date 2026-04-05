import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Stethoscope, Syringe, Layers, Activity, SmilePlus } from "lucide-react";

const services = [
  {
    title: "Teeth Cleaning",
    description: "Professional scaling and polishing to remove plaque, tartar, and prevent gum disease.",
    icon: Sparkles,
  },
  {
    title: "Root Canal Treatment",
    description: "Painless procedure to save infected teeth, using advanced endodontic technology.",
    icon: Activity,
  },
  {
    title: "Dental Implants",
    description: "Permanent, natural-looking replacement for missing teeth to restore your perfect smile.",
    icon: Syringe,
  },
  {
    title: "Braces & Aligners",
    description: "Straighten your teeth with traditional braces or modern invisible aligners.",
    icon: Layers,
  },
  {
    title: "Teeth Whitening",
    description: "Safe and effective treatments to brighten your smile by several shades in one visit.",
    icon: SmilePlus,
  },
  {
    title: "General Dentistry",
    description: "Comprehensive checkups, fillings, and preventive care for the whole family.",
    icon: Stethoscope,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Our Dental Services
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              We offer comprehensive dental care under one roof, utilizing the latest technology and techniques for your optimal comfort.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-800 hover:-translate-y-1 bg-white dark:bg-slate-900 overflow-hidden group">
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-slate-600 dark:text-slate-400">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
