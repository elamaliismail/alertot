import { create } from 'zustand';
import { initialProducts } from '../utils/mockData';
import { getRiskLevel, sortByRisk } from '../utils/stockUtils';
import { sendProduct } from '../services/webhookService';

export const useProductStore = create((set, get) => ({
  products: initialProducts,
  alerts: initialProducts.filter((product) => getRiskLevel(product) === 'CRITICAL'),
  loading: false,
  error: null,
  setProducts: (products) =>
    set({
      products,
      alerts: products.filter((product) => getRiskLevel(product) === 'CRITICAL'),
    }),
  addProduct: (product) =>
    set((state) => {
      const products = [product, ...state.products];
      return {
        products,
        alerts: products.filter((item) => getRiskLevel(item) === 'CRITICAL'),
      };
    }),
  upsertProduct: (product) =>
    set((state) => {
      const exists = state.products.find((p) => p.product_id === product.product_id);
      const products = exists
        ? state.products.map((p) =>
          p.product_id === product.product_id
            ? { ...p, ...product, current_stock: p.current_stock + product.current_stock }
            : p,
        )
        : [product, ...state.products];
      return {
        products,
        alerts: products.filter((item) => getRiskLevel(item) === 'CRITICAL'),
      };
    }),
  computeAlerts: () =>
    set((state) => ({
      alerts: sortByRisk(state.products).filter((product) => product.riskLevel === 'CRITICAL'),
    })),
  requestOrder: async (product) => {
    set({ loading: true, error: null });
    try {
      const response = await sendProduct(product);
      set({ loading: false });
      return response;
    } catch (error) {
      set({ loading: false, error });
      throw error;
    }
  },
}));
