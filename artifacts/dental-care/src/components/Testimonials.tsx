import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const testimonials = [
  {
    name: "Rahul Sharma",
    rating: 5,
    text: "Excellent experience. The clinic is exceptionally clean and the doctor is very patient. Explained the root canal process clearly and it was completely painless. Highly recommend for families in Rudrapur.",
    initials: "RS",
  },
  {
    name: "Priya Singh",
    rating: 5,
    text: "Got my teeth whitening done here before my wedding. The results were amazing! The staff made me feel very comfortable and the pricing was very transparent with no hidden costs.",
    initials: "PS",
  },
  {
    name: "Amit Kumar",
    rating: 5,
    text: "Best dental clinic in Rudrapur. I took my mother here for dental implants. The doctor was very gentle with her and the modern equipment they use makes a huge difference. Very satisfied.",
    initials: "AK",
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Patient Stories
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Don't just take our word for it. Here's what our patients have to say about their experience with us.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg bg-white dark:bg-slate-900 relative">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</h4>
                    <div className="flex gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
