import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Search, Filter, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import MedicineCard from "@/components/medicine-card";

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("any");

  // Mock marketplace listings - in real app this would come from API
  const { data: listings = [] } = useQuery({
    queryKey: ["/api/marketplace", searchQuery, selectedCategory, priceRange],
    queryFn: async () => {
      // In real implementation, this would make actual API call
      return [
        {
          id: "1",
          name: "Metformin 500mg",
          price: 12.99,
          description: "60 tablets remaining, expires March 2025",
          seller: { initials: "AS", name: "Alex S." },
          image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
          verified: true
        },
        {
          id: "2", 
          name: "Lisinopril 10mg",
          price: 8.50,
          description: "30 tablets remaining, expires June 2025",
          seller: { initials: "MJ", name: "Maria J." },
          image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
          verified: true
        },
        {
          id: "3",
          name: "Vitamin D3 1000 IU",
          price: 15.00,
          description: "90 capsules remaining, expires January 2026", 
          seller: { initials: "DK", name: "David K." },
          image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
          verified: true
        },
        {
          id: "4",
          name: "Atorvastatin 20mg",
          price: 18.99,
          description: "45 tablets remaining, expires April 2025",
          seller: { initials: "RL", name: "Robert L." },
          image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
          verified: true
        },
        {
          id: "5",
          name: "Omeprazole 20mg",
          price: 10.50,
          description: "28 capsules remaining, expires August 2025",
          seller: { initials: "SP", name: "Sarah P." },
          image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
          verified: true
        },
        {
          id: "6",
          name: "Amlodipine 5mg", 
          price: 11.25,
          description: "50 tablets remaining, expires May 2025",
          seller: { initials: "JW", name: "John W." },
          image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
          verified: true
        }
      ];
    }
  });

  const addToCart = (listingId: string) => {
    // In real app, this would add item to cart via API
    console.log(`Add listing ${listingId} to cart`);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="marketplace-title">
              Medicine Marketplace
            </h1>
            <p className="text-muted-foreground" data-testid="marketplace-description">
              Buy and sell leftover medicines safely and affordably
            </p>
          </div>
          <Button className="btn-secondary mt-4 md:mt-0" data-testid="list-medicine-button">
            <Plus className="w-4 h-4 mr-2" />
            List Your Medicine
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Search Medicine
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search by name or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="search-medicine-input"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Category
                </label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory} data-testid="category-select">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="pain-relief">Pain Relief</SelectItem>
                    <SelectItem value="blood-pressure">Blood Pressure</SelectItem>
                    <SelectItem value="diabetes">Diabetes</SelectItem>
                    <SelectItem value="vitamins">Vitamins</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Price Range
                </label>
                <Select value={priceRange} onValueChange={setPriceRange} data-testid="price-range-select">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Price</SelectItem>
                    <SelectItem value="under-10">Under $10</SelectItem>
                    <SelectItem value="10-25">$10 - $25</SelectItem>
                    <SelectItem value="25-50">$25 - $50</SelectItem>
                    <SelectItem value="over-50">Over $50</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {listings.map((listing) => (
            <MedicineCard
              key={listing.id}
              listing={listing}
              onAddToCart={() => addToCart(listing.id)}
              data-testid={`listing-${listing.id}`}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline" className="px-8" data-testid="load-more-button">
            Load More Listings
          </Button>
        </div>
      </div>
    </div>
  );
}
