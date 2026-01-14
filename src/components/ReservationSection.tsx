"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CalendarIcon, Loader2, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import emailjs from '@emailjs/browser';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    date: z.date(),
    time: z.string().min(1, "Please select a time."),
    guests: z.string().min(1, "Please select number of guests."),
});

type FormValues = z.infer<typeof formSchema>;

export default function ReservationSection() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
    });

    const date = watch("date");

    const onSubmit = async (data: FormValues) => {
        setIsSubmitting(true);

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

        if (!serviceId || !templateId || !publicKey) {
            console.error("EmailJS credentials missing");
            alert("Reservation system is currently in demo mode. Please configure EmailJS keys.");
            setIsSubmitting(false);
            return;
        }

        try {
            // Create a detailed message string that works with generic templates (like your portfolio one)
            // This ensures all data is visible even if the template only has {{message}}
            const detailedMessage = `
NEW RESERVATION REQUEST
----------------------
Name:   ${data.name}
Phone:  ${data.phone}
Email:  ${data.email}
Date:   ${format(data.date, 'PPP')}
Time:   ${data.time}
Guests: ${data.guests}
            `.trim();

            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: data.name,
                    from_email: data.email,
                    // We still send individual fields in case a custom template uses them
                    phone: data.phone,
                    date: format(data.date, 'PPP'),
                    time: data.time,
                    guests: data.guests,
                    // This creates a robust fallback
                    message: detailedMessage
                },
                publicKey
            );
            console.log("Reservation Sent:", data);
            setIsSuccess(true);
        } catch (error) {
            console.error("Failed to send reservation:", error);
            alert("Failed to send reservation request. Please try again or call us.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="reservations" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-y border-white/5 overflow-hidden">
            {/* Background Texture/Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900/50 via-zinc-950 to-zinc-950 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Book a Table</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-medium text-white">Reserve Your Experience</h3>
                </div>

                <div className="grid lg:grid-cols-2 gap-0 overflow-hidden rounded-3xl border border-white/10 shadow-2xl bg-zinc-900/50 backdrop-blur-sm">
                    {/* Left Column: Visuals */}
                    <div className="relative h-[400px] lg:h-auto w-full group overflow-hidden">
                        <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/10 transition-colors duration-500" />
                        <img
                            src="/restaurant-interior.png"
                            alt="Kimura Sushi Interior"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Policy Message Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent z-20">
                            <div className="text-white/90 italic font-serif text-lg leading-relaxed border-l-2 border-primary pl-4">
                                <p>"Table is kept for 30 minutes after reservation time.</p>
                                <p>We appreciate you being on time."</p>
                            </div>
                            <p className="mt-4 text-sm text-white/50 uppercase tracking-widest font-medium">Join us for an unforgettable dining journey.</p>
                        </div>
                    </div>

                    {/* Right Column: Key Form */}
                    <div className="p-8 md:p-12 lg:p-16 bg-zinc-900/80 backdrop-blur-md">
                        {isSuccess ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="flex justify-center mb-6">
                                    <CheckCircle2 className="h-20 w-20 text-primary animate-in zoom-in duration-300" />
                                </div>
                                <h3 className="text-3xl font-serif text-white mb-4">Reservation Confirmed!</h3>
                                <p className="text-gray-400 max-w-xs mx-auto mb-8">We look forward to welcoming you to Kimura Sushi. A confirmation email has been sent.</p>
                                <Button
                                    variant="outline"
                                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                                    onClick={() => setIsSuccess(false)}
                                >
                                    Make Another Reservation
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-gray-300 text-xs uppercase tracking-wider font-semibold">Name</Label>
                                        <Input id="name" placeholder="John Doe" {...register("name")} className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-11" />
                                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-gray-300 text-xs uppercase tracking-wider font-semibold">Email</Label>
                                        <Input id="email" type="email" placeholder="john@example.com" {...register("email")} className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-11" />
                                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone" className="text-gray-300 text-xs uppercase tracking-wider font-semibold">Phone</Label>
                                        <Input id="phone" type="tel" placeholder="(555) 123-4567" {...register("phone")} className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-11" />
                                        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-gray-300 text-xs uppercase tracking-wider font-semibold">Guests</Label>
                                        <Select onValueChange={(val) => setValue("guests", val)}>
                                            <SelectTrigger className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-11">
                                                <SelectValue placeholder="Select guests" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-zinc-900 border-white/10 text-white">
                                                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                                    <SelectItem key={num} value={num.toString()} className="focus:bg-white/10 focus:text-white">{num} {num === 1 ? 'Guest' : 'Guests'}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {errors.guests && <p className="text-red-400 text-xs mt-1">{errors.guests.message}</p>}
                                    </div>

                                    <div className="space-y-2 flex flex-col">
                                        <Label className="text-gray-300 text-xs uppercase tracking-wider font-semibold">Date</Label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant={"outline"}
                                                    className={cn(
                                                        "w-full justify-start text-left font-normal bg-white/5 border-white/10 hover:bg-white/10 hover:text-white text-white h-11",
                                                        !date && "text-muted-foreground"
                                                    )}
                                                >
                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0 z-50 bg-zinc-900 border-white/10 text-white">
                                                <Calendar
                                                    mode="single"
                                                    selected={date}
                                                    onSelect={(date) => setValue("date", date as Date)}
                                                    initialFocus
                                                    disabled={(date) => date < new Date()}
                                                    className="bg-zinc-900 text-white rounded-md border border-white/10"
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-gray-300 text-xs uppercase tracking-wider font-semibold">Time</Label>
                                        <Select onValueChange={(val) => setValue("time", val)}>
                                            <SelectTrigger className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-11">
                                                <SelectValue placeholder="Select time" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-zinc-900 border-white/10 text-white">
                                                {["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((time) => (
                                                    <SelectItem key={time} value={time} className="focus:bg-white/10 focus:text-white">{time}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time.message}</p>}
                                    </div>
                                </div>
                                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-white/90 hover:text-black h-12 text-sm uppercase tracking-widest font-bold transition-all duration-300 mt-2" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Processing...
                                        </>
                                    ) : (
                                        "Confirm Reservation"
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section >
    );
}
