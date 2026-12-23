export const initialProducts = [
  { id: 1, name: 'Fresh Tomatoes', category: 'Vegetables', price: 32, unit: '1 kg', stock: 35, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700&q=85', badge: 'Fresh pick' },
  { id: 2, name: 'Organic Bananas', category: 'Fruits', price: 48, unit: '1 dozen', stock: 24, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700&q=85', badge: 'Popular' },
  { id: 3, name: 'Farm Fresh Milk', category: 'Dairy', price: 30, unit: '1 litre', stock: 18, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700&q=85' },
  { id: 4, name: 'Green Broccoli', category: 'Vegetables', price: 65, unit: '1 pc', stock: 12, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700&q=85' },
  { id: 5, name: 'Red Apples', category: 'Fruits', price: 120, unit: '1 kg', stock: 20, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700&q=85', badge: 'Best seller' },
  { id: 6, name: 'Brown Bread', category: 'Bakery', price: 45, unit: '1 pack', stock: 15, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&q=85' },
  { id: 7, name: 'Fresh Carrots', category: 'Vegetables', price: 38, unit: '500 g', stock: 28, image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=700&q=85' },
  { id: 8, name: 'Orange Juice', category: 'Beverages', price: 85, unit: '1 bottle', stock: 9, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700&q=85' },
  { id: 9, name: 'Fresh Spinach', category: 'Vegetables', price: 25, unit: '1 bunch', stock: 4, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=700&q=85', badge: 'Low stock' },
  { id: 10, name: 'Strawberries', category: 'Fruits', price: 99, unit: '1 box', stock: 14, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=700&q=85' },
  { id: 11, name: 'Cheddar Cheese', category: 'Dairy', price: 110, unit: '200 g', stock: 11, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=700&q=85' },
  { id: 12, name: 'Whole Wheat Pasta', category: 'Staples', price: 72, unit: '500 g', stock: 30, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=700&q=85' },
].map(p => ({ ...p, price: Number.isFinite(p.price) ? p.price : 30 }))

export const categories = [
  { name: 'Vegetables', emoji: '🥬', color: 'mint' },
  { name: 'Fruits', emoji: '🍎', color: 'peach' },
  { name: 'Dairy', emoji: '🥛', color: 'blue' },
  { name: 'Bakery', emoji: '🥖', color: 'yellow' },
  { name: 'Beverages', emoji: '🧃', color: 'lavender' },
  { name: 'Staples', emoji: '🌾', color: 'mint' },
]