import React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  date: z.date({
    required_error: "Please select an appointment date.",
  }),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function Appointment() {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    // In a real app, this would be an API call
    console.log("Appointment request:", data);
    
    toast({
      title: "Appointment Requested!",
      description: "We'll contact you shortly to confirm your booking.",
      variant: "default",
    });
    
    form.reset();
  };

  return (
    <section id="appointment" className="py-20 bg-primary/5 dark:bg-primary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-100 dark:border-slate-800">
          
          {/* Left Info Panel */}
          <div className="w-full md:w-2/5 bg-primary p-10 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-4">Book Your Visit</h3>
              <p className="text-primary-foreground/80 mb-8">
                Schedule your appointment online and skip the wait. We're currently accepting new patients.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-lg opacity-90">Call Us Directly</h4>
                  <p className="text-xl font-bold mt-1">+91 82720 70801</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg opacity-90">Location</h4>
                  <p className="mt-1 opacity-90 leading-relaxed">
                    P-2, Veer Hakikat Rai Marg,<br/>
                    near Gandhi Park Rd,<br/>
                    Rudrapur, Uttarakhand
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Form Panel */}
          <div className="w-full md:w-3/5 p-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-slate-50 dark:bg-slate-950" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+91 XXXXX XXXXX" {...field} className="bg-slate-50 dark:bg-slate-950" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Preferred Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal bg-slate-50 dark:bg-slate-950",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < new Date(new Date().setHours(0, 0, 0, 0))
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message / Dental Issue (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us what you're coming in for..." 
                          className="resize-none bg-slate-50 dark:bg-slate-950 h-24"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" size="lg" className="w-full font-bold text-lg h-14">
                  Confirm Booking Request
                </Button>
              </form>
            </Form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
