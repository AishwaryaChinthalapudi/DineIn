"use client";

import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactSection() {
    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-border/10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">Contact Us</h2>
                    <div className="h-1 w-20 bg-primary"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left Column: Contact Info & Map */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-start space-x-4">
                                <MapPin className="w-6 h-6 text-primary mt-1 shrink-0" />
                                <p className="text-muted-foreground text-lg">
                                    1422 W TAYLOR ST # 1F, 1f, CHICAGO, IL 60607, United States
                                </p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Phone className="w-6 h-6 text-primary shrink-0" />
                                <p className="text-muted-foreground text-lg">
                                    +1 312-846-6965
                                </p>
                            </div>
                        </div>

                        {/* Google Map Embed */}
                        <div className="w-full h-[400px] rounded-lg overflow-hidden border border-border/30 grayscale-[0.5] hover:grayscale-0 transition-all duration-500">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.652986346765!2d-87.66441668455887!3d41.87978897922206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2dcd71c0d7ff%3A0x66f60904d9620025!2s1422%20W%20Taylor%20St%20%231f%2C%20Chicago%2C%20IL%2060607!5e0!3m2!1sen!2sus!4v1625680000000!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="bg-card p-8 rounded-xl border border-border/30 shadow-lg">
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="contact-name" className="text-foreground">Name</Label>
                                <Input id="contact-name" placeholder="" className="bg-background border-border h-12" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="contact-email" className="text-foreground">Email</Label>
                                <Input id="contact-email" type="email" placeholder="" className="bg-background border-border h-12" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="contact-message" className="text-foreground">Your message</Label>
                                <Textarea id="contact-message" placeholder="" className="bg-background border-border min-h-[150px]" />
                            </div>

                            <div className="flex items-center space-x-2">
                                <div className="h-16 w-full bg-muted/20 border border-border rounded flex items-center justify-center text-muted-foreground text-sm">
                                    {/* Placeholder for Captcha */}
                                    [Captcha Placeholder: I am human]
                                </div>
                            </div>

                            <Button type="submit" className="w-full bg-[#C25E00] hover:bg-[#A04D00] text-white font-medium h-12 text-lg rounded-md transition-colors">
                                Submit
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
