import { 
  type User, 
  type InsertUser, 
  type Medicine, 
  type InsertMedicine,
  type MarketplaceListing,
  type InsertMarketplaceListing,
  type Donation,
  type InsertDonation,
  type Reminder,
  type InsertReminder,
  type FoodLog,
  type InsertFoodLog,
  type Order,
  type InsertOrder,
  type CartItem,
  type InsertCartItem
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  // Medicines
  getMedicine(id: string): Promise<Medicine | undefined>;
  getMedicines(): Promise<Medicine[]>;
  searchMedicines(query: string): Promise<Medicine[]>;
  createMedicine(medicine: InsertMedicine): Promise<Medicine>;

  // Marketplace
  getMarketplaceListing(id: string): Promise<MarketplaceListing | undefined>;
  getMarketplaceListings(): Promise<MarketplaceListing[]>;
  getMarketplaceListingsBySeller(sellerId: string): Promise<MarketplaceListing[]>;
  searchMarketplaceListings(query?: string, category?: string, minPrice?: number, maxPrice?: number): Promise<MarketplaceListing[]>;
  createMarketplaceListing(listing: InsertMarketplaceListing): Promise<MarketplaceListing>;
  updateMarketplaceListing(id: string, updates: Partial<InsertMarketplaceListing>): Promise<MarketplaceListing | undefined>;
  deleteMarketplaceListing(id: string): Promise<boolean>;

  // Donations
  getDonation(id: string): Promise<Donation | undefined>;
  getDonations(): Promise<Donation[]>;
  getDonationsByDonor(donorId: string): Promise<Donation[]>;
  createDonation(donation: InsertDonation): Promise<Donation>;
  updateDonation(id: string, updates: Partial<InsertDonation>): Promise<Donation | undefined>;

  // Reminders
  getReminder(id: string): Promise<Reminder | undefined>;
  getRemindersByUser(userId: string): Promise<Reminder[]>;
  createReminder(reminder: InsertReminder): Promise<Reminder>;
  updateReminder(id: string, updates: Partial<InsertReminder>): Promise<Reminder | undefined>;
  deleteReminder(id: string): Promise<boolean>;

  // Food Logs
  getFoodLog(id: string): Promise<FoodLog | undefined>;
  getFoodLogsByUser(userId: string): Promise<FoodLog[]>;
  getFoodLogsByUserAndDate(userId: string, date: string): Promise<FoodLog[]>;
  createFoodLog(foodLog: InsertFoodLog): Promise<FoodLog>;
  updateFoodLog(id: string, updates: Partial<InsertFoodLog>): Promise<FoodLog | undefined>;

  // Orders
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByUser(userId: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;

  // Cart
  getCartItemsByUser(userId: string): Promise<CartItem[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(userId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private medicines: Map<string, Medicine> = new Map();
  private marketplaceListings: Map<string, MarketplaceListing> = new Map();
  private donations: Map<string, Donation> = new Map();
  private reminders: Map<string, Reminder> = new Map();
  private foodLogs: Map<string, FoodLog> = new Map();
  private orders: Map<string, Order> = new Map();
  private cartItems: Map<string, CartItem> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Create sample medicines
    const sampleMedicines: Medicine[] = [
      {
        id: "1",
        name: "Metformin 500mg",
        genericName: "Metformin Hydrochloride",
        strength: "500mg",
        form: "Tablet",
        category: "Diabetes",
        description: "Used to treat type 2 diabetes",
        instructions: "Take 1-2 tablets twice daily with meals",
        foodCompatibility: {
          safe: ["Complex carbohydrates", "Lean proteins", "Vegetables"] as string[],
          warning: ["Large amounts of alcohol"] as string[],
          avoid: ["Excessive alcohol"] as string[]
        },
        sideEffects: ["Nausea", "Diarrhea", "Metallic taste"],
        createdAt: new Date()
      },
      {
        id: "2",
        name: "Lisinopril 10mg",
        genericName: "Lisinopril",
        strength: "10mg",
        form: "Tablet",
        category: "Blood Pressure",
        description: "ACE inhibitor for high blood pressure",
        instructions: "Take 1 tablet once daily",
        foodCompatibility: {
          safe: ["Normal diet"],
          warning: ["High potassium foods"],
          avoid: ["Salt substitutes with potassium"]
        },
        sideEffects: ["Dry cough", "Dizziness", "Fatigue"],
        createdAt: new Date()
      },
      {
        id: "3",
        name: "Vitamin D3 1000 IU",
        genericName: "Cholecalciferol",
        strength: "1000 IU",
        form: "Capsule",
        category: "Vitamins",
        description: "Vitamin D supplement",
        instructions: "Take 1 capsule daily with fat-containing meal",
        foodCompatibility: {
          safe: ["Fat-containing foods", "Dairy products"],
          warning: [],
          avoid: []
        },
        sideEffects: ["Rare side effects"],
        createdAt: new Date()
      }
    ];

    sampleMedicines.forEach(medicine => {
      this.medicines.set(medicine.id, medicine);
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      addresses: (insertUser.addresses as string[]) || [],
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { 
      ...user, 
      ...updates,
      addresses: (updates.addresses as string[]) || user.addresses
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Medicines
  async getMedicine(id: string): Promise<Medicine | undefined> {
    return this.medicines.get(id);
  }

  async getMedicines(): Promise<Medicine[]> {
    return Array.from(this.medicines.values());
  }

  async searchMedicines(query: string): Promise<Medicine[]> {
    const medicines = Array.from(this.medicines.values());
    return medicines.filter(medicine => 
      medicine.name.toLowerCase().includes(query.toLowerCase()) ||
      medicine.genericName.toLowerCase().includes(query.toLowerCase()) ||
      medicine.category.toLowerCase().includes(query.toLowerCase())
    );
  }

  async createMedicine(insertMedicine: InsertMedicine): Promise<Medicine> {
    const id = randomUUID();
    const medicine: Medicine = { 
      ...insertMedicine, 
      id,
      description: insertMedicine.description ?? null,
      instructions: insertMedicine.instructions ?? null,
      foodCompatibility: insertMedicine.foodCompatibility ?? null,
      sideEffects: insertMedicine.sideEffects ?? null,
      createdAt: new Date()
    };
    this.medicines.set(id, medicine);
    return medicine;
  }

  // Marketplace
  async getMarketplaceListing(id: string): Promise<MarketplaceListing | undefined> {
    return this.marketplaceListings.get(id);
  }

  async getMarketplaceListings(): Promise<MarketplaceListing[]> {
    return Array.from(this.marketplaceListings.values()).filter(listing => listing.isActive);
  }

  async getMarketplaceListingsBySeller(sellerId: string): Promise<MarketplaceListing[]> {
    return Array.from(this.marketplaceListings.values())
      .filter(listing => listing.sellerId === sellerId);
  }

  async searchMarketplaceListings(query?: string, category?: string, minPrice?: number, maxPrice?: number): Promise<MarketplaceListing[]> {
    let listings = Array.from(this.marketplaceListings.values()).filter(listing => listing.isActive);
    
    if (query) {
      listings = listings.filter(listing => {
        const medicine = this.medicines.get(listing.medicineId);
        return medicine && (
          medicine.name.toLowerCase().includes(query.toLowerCase()) ||
          medicine.genericName.toLowerCase().includes(query.toLowerCase())
        );
      });
    }

    if (category && category !== "All Categories") {
      listings = listings.filter(listing => {
        const medicine = this.medicines.get(listing.medicineId);
        return medicine && medicine.category === category;
      });
    }

    if (minPrice !== undefined) {
      listings = listings.filter(listing => parseFloat(listing.price) >= minPrice);
    }

    if (maxPrice !== undefined) {
      listings = listings.filter(listing => parseFloat(listing.price) <= maxPrice);
    }

    return listings;
  }

  async createMarketplaceListing(insertListing: InsertMarketplaceListing): Promise<MarketplaceListing> {
    const id = randomUUID();
    const listing: MarketplaceListing = { 
      ...insertListing, 
      id,
      isActive: true,
      createdAt: new Date()
    };
    this.marketplaceListings.set(id, listing);
    return listing;
  }

  async updateMarketplaceListing(id: string, updates: Partial<InsertMarketplaceListing>): Promise<MarketplaceListing | undefined> {
    const listing = this.marketplaceListings.get(id);
    if (!listing) return undefined;
    
    const updatedListing = { ...listing, ...updates };
    this.marketplaceListings.set(id, updatedListing);
    return updatedListing;
  }

  async deleteMarketplaceListing(id: string): Promise<boolean> {
    return this.marketplaceListings.delete(id);
  }

  // Donations
  async getDonation(id: string): Promise<Donation | undefined> {
    return this.donations.get(id);
  }

  async getDonations(): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(donation => donation.isAvailable);
  }

  async getDonationsByDonor(donorId: string): Promise<Donation[]> {
    return Array.from(this.donations.values())
      .filter(donation => donation.donorId === donorId);
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const id = randomUUID();
    const donation: Donation = { 
      ...insertDonation, 
      id,
      isAvailable: true,
      createdAt: new Date()
    };
    this.donations.set(id, donation);
    return donation;
  }

  async updateDonation(id: string, updates: Partial<InsertDonation>): Promise<Donation | undefined> {
    const donation = this.donations.get(id);
    if (!donation) return undefined;
    
    const updatedDonation = { ...donation, ...updates };
    this.donations.set(id, updatedDonation);
    return updatedDonation;
  }

  // Reminders
  async getReminder(id: string): Promise<Reminder | undefined> {
    return this.reminders.get(id);
  }

  async getRemindersByUser(userId: string): Promise<Reminder[]> {
    return Array.from(this.reminders.values())
      .filter(reminder => reminder.userId === userId);
  }

  async createReminder(insertReminder: InsertReminder): Promise<Reminder> {
    const id = randomUUID();
    const reminder: Reminder = { 
      ...insertReminder, 
      id,
      instructions: insertReminder.instructions ?? null,
      isEnabled: insertReminder.isEnabled ?? true,
      startDate: insertReminder.startDate || new Date(),
      endDate: insertReminder.endDate ?? null
    };
    this.reminders.set(id, reminder);
    return reminder;
  }

  async updateReminder(id: string, updates: Partial<InsertReminder>): Promise<Reminder | undefined> {
    const reminder = this.reminders.get(id);
    if (!reminder) return undefined;
    
    const updatedReminder = { ...reminder, ...updates };
    this.reminders.set(id, updatedReminder);
    return updatedReminder;
  }

  async deleteReminder(id: string): Promise<boolean> {
    return this.reminders.delete(id);
  }

  // Food Logs
  async getFoodLog(id: string): Promise<FoodLog | undefined> {
    return this.foodLogs.get(id);
  }

  async getFoodLogsByUser(userId: string): Promise<FoodLog[]> {
    return Array.from(this.foodLogs.values())
      .filter(log => log.userId === userId)
      .sort((a, b) => (b.loggedAt?.getTime() ?? 0) - (a.loggedAt?.getTime() ?? 0));
  }

  async getFoodLogsByUserAndDate(userId: string, date: string): Promise<FoodLog[]> {
    return Array.from(this.foodLogs.values())
      .filter(log => {
        const logDate = log.loggedAt?.toISOString().split('T')[0];
        return log.userId === userId && logDate === date;
      });
  }

  async createFoodLog(insertFoodLog: InsertFoodLog): Promise<FoodLog> {
    const id = randomUUID();
    const foodLog: FoodLog = { 
      ...insertFoodLog, 
      id,
      foods: insertFoodLog.foods as {name: string, calories: number}[],
      loggedAt: new Date()
    };
    this.foodLogs.set(id, foodLog);
    return foodLog;
  }

  async updateFoodLog(id: string, updates: Partial<InsertFoodLog>): Promise<FoodLog | undefined> {
    const foodLog = this.foodLogs.get(id);
    if (!foodLog) return undefined;
    
    const updatedFoodLog = { 
      ...foodLog, 
      ...updates,
      foods: (updates.foods as {name: string, calories: number}[]) || foodLog.foods
    };
    this.foodLogs.set(id, updatedFoodLog);
    return updatedFoodLog;
  }

  // Orders
  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrdersByUser(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values())
      .filter(order => order.userId === userId)
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id,
      items: insertOrder.items as {listingId: string, quantity: number, price: number}[],
      status: "pending",
      createdAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    
    const updatedOrder = { ...order, status };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  // Cart
  async getCartItemsByUser(userId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values())
      .filter(item => item.userId === userId);
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    const id = randomUUID();
    const cartItem: CartItem = { 
      ...insertCartItem, 
      id,
      quantity: insertCartItem.quantity ?? 1,
      addedAt: new Date()
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const cartItem = this.cartItems.get(id);
    if (!cartItem) return undefined;
    
    const updatedCartItem = { ...cartItem, quantity };
    this.cartItems.set(id, updatedCartItem);
    return updatedCartItem;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(userId: string): Promise<boolean> {
    const userCartItems = Array.from(this.cartItems.entries())
      .filter(([_, item]) => item.userId === userId);
    
    userCartItems.forEach(([id, _]) => {
      this.cartItems.delete(id);
    });
    
    return true;
  }
}

export const storage = new MemStorage();
