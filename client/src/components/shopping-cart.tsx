import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { X, Plus, Minus, Trash2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShoppingCart({ isOpen, onClose }: ShoppingCartProps) {
  // Mock cart data - in real app this would come from API
  const cartItems = [
    {
      id: "1",
      name: "Metformin 500mg",
      quantity: 1,
      price: 12.99,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80",
      description: "60 tablets"
    },
    {
      id: "2", 
      name: "Lisinopril 10mg",
      quantity: 1,
      price: 8.50,
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80",
      description: "30 tablets"
    },
    {
      id: "3",
      name: "Vitamin D3 1000 IU", 
      quantity: 1,
      price: 15.00,
      image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80",
      description: "90 capsules"
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 4.99;
  const tax = subtotal * 0.09;
  const total = subtotal + shipping + tax;

  const updateQuantity = (itemId: string, newQuantity: number) => {
    // In real app, this would update the cart via API
    console.log(`Update item ${itemId} to quantity ${newQuantity}`);
  };

  const removeItem = (itemId: string) => {
    // In real app, this would remove item via API
    console.log(`Remove item ${itemId}`);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between" data-testid="cart-title">
            Shopping Cart
            <Badge variant="secondary" className="ml-2" data-testid="cart-item-count">
              {cartItems.length} items
            </Badge>
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-start space-x-4 pb-4 border-b" data-testid={`cart-item-${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                  data-testid={`cart-item-image-${item.id}`}
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1" data-testid={`cart-item-name-${item.id}`}>
                    {item.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2" data-testid={`cart-item-description-${item.id}`}>
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0"
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        data-testid={`decrease-quantity-${item.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium" data-testid={`quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        data-testid={`increase-quantity-${item.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-primary" data-testid={`item-price-${item.id}`}>
                        ${item.price.toFixed(2)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive p-1"
                        onClick={() => removeItem(item.id)}
                        data-testid={`remove-item-${item.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-muted/30 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-foreground mb-3" data-testid="order-summary-title">
            Order Summary
          </h3>
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium" data-testid="subtotal">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium" data-testid="shipping">
                ${shipping.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium" data-testid="tax">
                ${tax.toFixed(2)}
              </span>
            </div>
          </div>
          <Separator />
          <div className="pt-3 flex items-center justify-between">
            <span className="font-bold text-lg">Total</span>
            <span className="font-bold text-2xl text-primary" data-testid="total">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout Buttons */}
        <div className="space-y-3">
          <Button className="w-full btn-primary" data-testid="checkout-button">
            <Lock className="w-4 h-4 mr-2" />
            Proceed to Checkout
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={onClose}
            data-testid="continue-shopping-button"
          >
            Continue Shopping
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
