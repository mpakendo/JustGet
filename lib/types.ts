export interface ShoppingItem {
  id: string;        // crypto.randomUUID()
  name: string;      // e.g. "Milk"
  emoji: string;     // Single emoji character, e.g. "🥛"
  active: boolean;   // true = "to get", false = inactive
  createdAt: number; // Date.now() — used for stable insertion-order sort
}
