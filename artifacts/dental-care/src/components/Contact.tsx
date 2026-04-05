import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Visit Our Clinic
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Conveniently located in Rudrapur. Drop by or call us to schedule your visit.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Clinic Address</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  P-2, Veer Hakikat Rai Marg,<br />
                  near Gandhi Park Rd, near Durga Mandir Gali,<br />
                  Rudrapur, Uttarakhand 263153
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Phone Number</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-1">For appointments and emergencies:</p>
                <a href="tel:+918272070801" className="text-xl font-semibold text-primary hover:underline">
                  +91 82720 70801
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Working Hours</h3>
                <div className="space-y-1 text-slate-600 dark:text-slate-400">
                  <div className="flex justify-between w-48">
                    <span>Mon - Sat:</span>
                    <span className="font-medium text-slate-900 dark:text-slate-300">9:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between w-48">
                    <span>Sunday:</span>
                    <span className="font-medium text-slate-900 dark:text-slate-300">10:00 AM - 2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3479.23497534431!2d79.41142511455203!3d28.984900082245998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a081cd29580a1f%3A0x6b4b455d3148fbc8!2sRudrapur%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dental Care Centre Location Map"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
