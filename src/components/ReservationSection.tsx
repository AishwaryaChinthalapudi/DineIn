"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CalendarIcon, Loader2, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";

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
    requests: z.string().optional(),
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
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log("Reservation Data:", data);
        setIsSubmitting(false);
        setIsSuccess(true);
    };

    return (
        <section id="reservations" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900 border-y border-border/10">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-2">Book a Table</h2>
                    <h3 className="text-3xl md:text-5xl font-serif font-medium text-white">Reserve Your Experience</h3>
                    <p className="mt-4 text-gray-400 max-w-lg mx-auto">
                        Join us for an unforgettable dining journey.
                    </p>
                    <div className="mt-6 text-sm text-gray-500 max-w-md mx-auto p-4 border border-white/5 rounded-lg bg-white/5 italic">
                        <p>Table is kept for 30 minutes after reservation time.</p>
                        <p>We appreciate you being on time.</p>
                    </div>
                </div>

                <div className="bg-card p-6 md:p-10 rounded-2xl border border-border/30 shadow-2xl">
                    {isSuccess ? (
                        <div className="text-center py-12">
                            <div className="flex justify-center mb-6">
                                <CheckCircle2 className="h-16 w-16 text-primary" />
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-2">Reservation Confirmed!</h3>
                            <p className="text-gray-400">We look forward to welcoming you to Kimura Sushi.</p>
                            <Button
                                variant="outline"
                                className="mt-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                                onClick={() => setIsSuccess(false)}
                            >
                                Make Another Reservation
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-gray-300">Name</Label>
                                    <Input id="name" placeholder="John Doe" {...register("name")} className="bg-background border-border" />
                                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-gray-300">Email</Label>
                                    <Input id="email" type="email" placeholder="john@example.com" {...register("email")} className="bg-background border-border" />
                                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone" className="text-gray-300">Phone</Label>
                                    <Input id="phone" type="tel" placeholder="(555) 123-4567" {...register("phone")} className="bg-background border-border" />
                                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-gray-300">Guests</Label>
                                    <Select onValueChange={(val) => setValue("guests", val)}>
                                        <SelectTrigger className="bg-background border-border">
                                            <SelectValue placeholder="Select guests" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                                <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'Guest' : 'Guests'}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.guests && <p className="text-red-500 text-sm">{errors.guests.message}</p>}
                                </div>

                                <div className="space-y-2 flex flex-col">
                                    <Label className="text-gray-300">Date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-full justify-start text-left font-normal bg-background border-border hover:bg-accent/10 hover:text-accent-foreground",
                                                    !date && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0 z-50">
                                            <Calendar
                                                mode="single"
                                                selected={date}
                                                onSelect={(date) => setValue("date", date as Date)}
                                                initialFocus
                                                disabled={(date) => date < new Date()}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-gray-300">Time</Label>
                                    <Select onValueChange={(val) => setValue("time", val)}>
                                        <SelectTrigger className="bg-background border-border">
                                            <SelectValue placeholder="Select time" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((time) => (
                                                <SelectItem key={time} value={time}>{time}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.time && <p className="text-red-500 text-sm">{errors.time.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="requests" className="text-gray-300">Special Requests (Optional)</Label>
                                <Textarea
                                    id="requests"
                                    placeholder="Allergies, special occasions, seating preferences..."
                                    {...register("requests")}
                                    className="bg-background border-border min-h-[100px]"
                                />
                            </div>

                            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-white/90 h-12 text-lg font-medium" disabled={isSubmitting}>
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
        </section>
    );
}
