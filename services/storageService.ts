import { Product, Banner, User, FlashSaleItem, Helper } from '../types';
import { PRODUCTS, FULL_CATEGORIES, INITIAL_BANNERS, INITIAL_HELPERS, INITIAL_USERS } from '../constants';
import { db } from '../firebaseConfig';
import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';

// Keys
const KEYS = {
  PRODUCTS: 'shopgenie_products',
  FLASH_SALES: 'shopgenie_flash_sales',
  BANNERS: 'shopgenie_banners',
  USERS: 'shopgenie_users',
  CURRENT_USER: 'shopgenie_current_user',
  HELPERS: 'shopgenie_helpers',
};

// Enrich products with stock status and quantity
const INITIAL_PRODUCTS = PRODUCTS.map(p => ({
  ...p,
  stockStatus: 'in_stock' as const,
  stockQuantity: 100 // Default stock for initial products
}));

// Circuit breaker for offline mode
let isOffline = false;

// Helper Function to get data from LocalStorage
const get = <T>(key: string, initial: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    if (initial !== undefined) {
        try {
          localStorage.setItem(key, JSON.stringify(initial));
        } catch (e) { console.error("Storage Init Error", e); }
    }
    return initial;
  }
  return JSON.parse(stored);
};

// Helper function to set data to LocalStorage
const set = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

// Timeout helper to fail fast if Firebase hangs
const withTimeout = <T>(promise: Promise<T>, ms: number): Promise<T> => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Timeout")), ms);
    promise
      .then(value => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch(reason => {
        clearTimeout(timer);
        reject(reason);
      });
  });
};

export const storageService = {
  // --- Connection Management ---
  resetConnectionStatus: () => {
    isOffline = false;
    console.log("Connection status reset. Attempting to reconnect...");
  },

  checkConnection: async (): Promise<boolean> => {
    if (isOffline) return false;

    try {
      // Reduced timeout for quicker offline fallback without blocking UI
      await withTimeout(getDocs(collection(db, 'banners')), 5000); 
      return true;
    } catch (error) {
      // Suppress specific timeout error logging to cleaner console
      if ((error as Error).message !== "Timeout") {
         console.warn("Connection check failed. Switching to Offline Mode.");
      }
      isOffline = true;
      return false;
    }
  },

  // --- Synchronization ---
  syncWithFirebase: async () => {
    try {
      const isConnected = await storageService.checkConnection();
      
      if (!isConnected) {
        console.log("Using Offline Mode (Local Data).");
        return false;
      }

      console.log("Starting Firebase Sync...");
      
      const syncOps = async () => {
        // Helper to push local data if Firebase is empty
        const seedIfEmpty = async (collectionName: string, localData: any[], idField: string = 'id') => {
          try {
             const snap = await getDocs(collection(db, collectionName));
             if (snap.empty && localData.length > 0) {
               console.log(`Firebase '${collectionName}' is empty. Pushing local data...`);
               for (const item of localData) {
                 await setDoc(doc(db, collectionName, String(item[idField])), item);
               }
             } else if (!snap.empty) {
               const data = snap.docs.map(d => d.data());
               set(`shopgenie_${collectionName}`, data);
             }
          } catch(e) {
             console.warn(`Failed to sync collection: ${collectionName}`);
             throw e;
          }
        };

        // Sync all collections
        await seedIfEmpty('products', get(KEYS.PRODUCTS, INITIAL_PRODUCTS));
        await seedIfEmpty('flash_sales', get(KEYS.FLASH_SALES, []));
        await seedIfEmpty('banners', get(KEYS.BANNERS, INITIAL_BANNERS));
        await seedIfEmpty('users', get(KEYS.USERS, INITIAL_USERS));
        await seedIfEmpty('helpers', get(KEYS.HELPERS, INITIAL_HELPERS));
      };

      await withTimeout(syncOps(), 10000); 
      window.dispatchEvent(new Event('storage')); // Notify app of potential data changes
      return true;

    } catch (error) {
      console.warn("Sync incomplete. Continuing in Offline Mode.");
      isOffline = true;
      return false;
    }
  },

  // --- Read Methods (Storefront) ---
  getProducts: () => get<Product[]>(KEYS.PRODUCTS, INITIAL_PRODUCTS),
  getFlashSales: () => get<FlashSaleItem[]>(KEYS.FLASH_SALES, []),
  getBanners: () => get<Banner[]>(KEYS.BANNERS, INITIAL_BANNERS),
  getUsers: () => get<User[]>(KEYS.USERS, INITIAL_USERS),

  // --- Admin Write Methods (Admin Panel) ---
  saveProduct: async (product: Product) => {
    const products = get<Product[]>(KEYS.PRODUCTS, INITIAL_PRODUCTS);
    const index = products.findIndex(p => p.id === product.id);
    if (index > -1) {
      products[index] = product;
    } else {
      products.push(product);
    }
    set(KEYS.PRODUCTS, products);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(setDoc(doc(db, 'products', String(product.id)), product), 3000);
      } catch (e) { 
        console.warn("Product saved locally. Firebase update failed."); 
        isOffline = true;
      }
    }
  },

  deleteProduct: async (productId: number) => {
    let products = get<Product[]>(KEYS.PRODUCTS, INITIAL_PRODUCTS);
    products = products.filter(p => p.id !== productId);
    set(KEYS.PRODUCTS, products);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(deleteDoc(doc(db, 'products', String(productId))), 3000);
      } catch (e) { 
        console.warn("Product deleted locally. Firebase update failed."); 
        isOffline = true;
      }
    }
  },

  saveFlashSale: async (item: FlashSaleItem) => {
    const items = get<FlashSaleItem[]>(KEYS.FLASH_SALES, []);
    const index = items.findIndex(i => i.id === item.id);
    if (index > -1) {
      items[index] = item;
    } else {
      items.push(item);
    }
    set(KEYS.FLASH_SALES, items);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(setDoc(doc(db, 'flash_sales', String(item.id)), item), 3000);
      } catch (e) { 
        console.warn("Flash sale saved locally. Firebase update failed.");
        isOffline = true;
      }
    }
  },

  deleteFlashSale: async (itemId: number) => {
    let items = get<FlashSaleItem[]>(KEYS.FLASH_SALES, []);
    items = items.filter(i => i.id !== itemId);
    set(KEYS.FLASH_SALES, items);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(deleteDoc(doc(db, 'flash_sales', String(itemId))), 3000);
      } catch (e) { 
        console.warn("Flash sale deleted locally. Firebase update failed."); 
        isOffline = true;
      }
    }
  },

  saveBanner: async (banner: Banner) => {
    const banners = get<Banner[]>(KEYS.BANNERS, INITIAL_BANNERS);
    const index = banners.findIndex(b => b.id === banner.id);
    if (index > -1) {
      banners[index] = banner;
    } else {
      banners.push(banner);
    }
    set(KEYS.BANNERS, banners);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(setDoc(doc(db, 'banners', banner.id), banner), 3000);
      } catch (e) { 
        console.warn("Banner saved locally. Firebase update failed.");
        isOffline = true;
      }
    }
  },

  deleteBanner: async (bannerId: string) => {
    let banners = get<Banner[]>(KEYS.BANNERS, INITIAL_BANNERS);
    banners = banners.filter(b => b.id !== bannerId);
    set(KEYS.BANNERS, banners);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(deleteDoc(doc(db, 'banners', bannerId)), 3000);
      } catch (e) { 
        console.warn("Banner deleted locally. Firebase update failed.");
        isOffline = true;
      }
    }
  },
  
  deleteUser: async (userId: string) => {
    let users = get<User[]>(KEYS.USERS, INITIAL_USERS);
    users = users.filter(u => u.id !== userId);
    set(KEYS.USERS, users);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(deleteDoc(doc(db, 'users', userId)), 3000);
      } catch (e) { 
        console.warn("User deleted locally. Firebase update failed."); 
        isOffline = true;
      }
    }
  },

  getHelpers: () => get<Helper[]>(KEYS.HELPERS, INITIAL_HELPERS),

  addHelper: async (helper: Helper) => {
    const helpers = get<Helper[]>(KEYS.HELPERS, []);
    if (helpers.some(h => h.email === helper.email)) {
      throw new Error("Email already exists for a helper");
    }
    helpers.push(helper);
    set(KEYS.HELPERS, helpers);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(setDoc(doc(db, 'helpers', helper.id), helper), 3000);
      } catch (e) { 
        console.warn("Helper added locally."); 
        isOffline = true;
      }
    }
  },

  saveHelper: async (helper: Helper) => {
    const helpers = get<Helper[]>(KEYS.HELPERS, []);
    const index = helpers.findIndex(h => h.id === helper.id);
    if (index > -1) {
      helpers[index] = helper;
    } else {
      helpers.push(helper);
    }
    set(KEYS.HELPERS, helpers);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(setDoc(doc(db, 'helpers', helper.id), helper), 3000);
      } catch (e) { 
        console.warn("Helper saved locally."); 
        isOffline = true;
      }
    }
  },

  deleteHelper: async (helperId: string) => {
    let helpers = get<Helper[]>(KEYS.HELPERS, []);
    helpers = helpers.filter(h => h.id !== helperId);
    set(KEYS.HELPERS, helpers);
    window.dispatchEvent(new Event('storage'));

    if (!isOffline) {
      try {
        await withTimeout(deleteDoc(doc(db, 'helpers', helperId)), 3000);
      } catch (e) { 
        console.warn("Helper deleted locally. Firebase update failed."); 
        isOffline = true;
      }
    }
  },

  // --- Limited Write Methods (User Actions) ---
  
  updateStock: async (productId: number, quantityToDeduct: number) => {
    const products = get<Product[]>(KEYS.PRODUCTS, INITIAL_PRODUCTS);
    const index = products.findIndex(p => p.id === productId);
    if (index >= 0) {
      const currentStock = products[index].stockQuantity || 0;
      products[index].stockQuantity = Math.max(0, currentStock - quantityToDeduct);
      
      if (products[index].stockQuantity === 0) {
        products[index].stockStatus = 'out_of_stock';
      }
      set(KEYS.PRODUCTS, products);

      if (!isOffline) {
        try {
          await withTimeout(setDoc(doc(db, 'products', String(productId)), products[index], { merge: true }), 3000);
        } catch (e) { 
          console.warn("Stock updated locally. Firebase update failed.");
          isOffline = true; 
        }
      }
    }
  },

  saveUser: async (user: User) => {
    const users = get<User[]>(KEYS.USERS, INITIAL_USERS);
    if (users.some(u => u.email === user.email)) {
      throw new Error("Email already registered");
    }
    users.push(user);
    set(KEYS.USERS, users);

    if (!isOffline) {
      try {
        await withTimeout(setDoc(doc(db, 'users', user.id), user), 3000);
      } catch (e) { 
        console.warn("User saved locally."); 
        isOffline = true;
      }
    }
  },

  // --- Session (Local Only) ---
  getCurrentUser: () => {
    const stored = localStorage.getItem(KEYS.CURRENT_USER);
    return stored ? JSON.parse(stored) as User : null;
  },
  setCurrentUser: (user: User | null) => {
    if (user) localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    else localStorage.removeItem(KEYS.CURRENT_USER);
  }
};