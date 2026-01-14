"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import emailjs from '@emailjs/browser';
import { CartItem } from "@/context/CartContext";

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    items: CartItem[];
    total: number;
    onSuccess: () => void;
}

export default function CheckoutModal({ isOpen, onClose, items, total, onSuccess }: CheckoutModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        notes: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

        if (!serviceId || !templateId || !publicKey) {
            alert("Checkout system is currently in demo mode. Please configure EmailJS keys.");
            setIsSubmitting(false);
            return;
        }

        // Format the order details
        const orderItems = items.map(item =>
            `- ${item.quantity}x ${item.title} (${item.price})`
        ).join('\n');

        const detailedMessage = `
NEW ONLINE ORDER
----------------
Customer: ${formData.name}
Phone:    ${formData.phone}
Email:    ${formData.email}
Type:     Pickup

ITEMS:
${orderItems}

Total: $${total.toFixed(2)}

Notes: ${formData.notes || "None"}
        `.trim();

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    phone: formData.phone,
                    // We reuse the same template fields as reservations
                    // putting the specialized order info into 'message'
                    message: detailedMessage,
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString(),
                    guests: "N/A (Online Order)"
                },
                publicKey
            );

            onSuccess();
            onClose();
        } catch (error) {
            console.error("Order failed:", error);
            alert("Failed to place order. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-white/10 text-white">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-serif text-primary">Complete Your Order</DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Please provide your details for pickup. Payment will be collected at the restaurant.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="checkout-name" className="text-gray-300">Name</Label>
                        <Input
                            id="checkout-name"
                            required
                            className="bg-zinc-900 border-white/10 text-white focus:border-primary/50"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="checkout-phone" className="text-gray-300">Phone</Label>
                            <Input
                                id="checkout-phone"
                                required
                                type="tel"
                                className="bg-zinc-900 border-white/10 text-white focus:border-primary/50"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="checkout-email" className="text-gray-300">Email</Label>
                            <Input
                                id="checkout-email"
                                required
                                type="email"
                                className="bg-zinc-900 border-white/10 text-white focus:border-primary/50"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="checkout-notes" className="text-gray-300">Order Notes (Optional)</Label>
                        <Textarea
                            id="checkout-notes"
                            placeholder="Allergies, extra sauce, etc."
                            className="bg-zinc-900 border-white/10 text-white focus:border-primary/50 min-h-[80px]"
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        />
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <div className="flex justify-between items-center mb-4 text-lg font-medium">
                            <span>Total to Pay</span>
                            <span className="text-primary">${total.toFixed(2)}</span>
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-primary text-primary-foreground hover:bg-white/90 h-12 text-base font-bold tracking-wide"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Placing Order...
                                </>
                            ) : (
                                "Place Order"
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
