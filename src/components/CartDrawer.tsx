"use client";

import { useState } from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import CheckoutModal from "./CheckoutModal";

export default function CartDrawer() {
    const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, clearCart } = useCart();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    if (!isCartOpen) return null;

    const total = items.reduce((sum, item) => {
        const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        return sum + (price * item.quantity);
    }, 0);

    const handleSuccess = () => {
        clearCart();
        setIsCartOpen(false);
        alert("Order placed successfully! We have received your order.");
    };

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-background h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 border-l border-border/20">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border/20">
                    <h2 className="text-xl font-serif font-medium">Your Order</h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsCartOpen(false)}
                        className="hover:bg-muted/20"
                    >
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                {/* Items */}
                <div className="flex-1 p-6 overflow-y-auto">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center space-y-4 text-center text-muted-foreground opacity-60">
                            <span className="text-4xl">🛒</span>
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="flex-1 space-y-1">
                                        <h3 className="font-medium leading-none">{item.title}</h3>
                                        <p className="text-sm text-primary font-medium">{item.price}</p>
                                    </div>
                                    <div className="flex items-center gap-3 bg-muted/20 rounded-md p-1">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 hover:bg-white/10"
                                            onClick={() => updateQuantity(item.id, -1)}
                                        >
                                            <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 hover:bg-white/10"
                                            onClick={() => updateQuantity(item.id, 1)}
                                        >
                                            <Plus className="h-3 w-3" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-6 border-t border-border/20 space-y-4 bg-muted/5">
                        <div className="flex items-center justify-between text-lg font-medium">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <Button
                            className="w-full h-12 text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90"
                            onClick={() => setIsCheckoutOpen(true)}
                        >
                            Checkout
                        </Button>
                    </div>
                )}
            </div>

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                items={items}
                total={total}
                onSuccess={handleSuccess}
            />
        </div>
    );
}
