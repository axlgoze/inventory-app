import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageService } from '../services/LocalStorageService'


describe('LocalStorageService', () => {
    let storage;

    beforeEach(() => {
        storage = new LocalStorageService();
        localStorage.clear();
    });


    it('should save a valid product to local Storage', () => {
        // 1. ARRANGE
        const mockProduct = { name: 'antigravity', price: 20, category: 'AI' };



        // 2. ACTUAR
        storage.addProduct(mockProduct);

        // OBSERVAR
        const savedValue = localStorage.getItem('products');

        expect(savedValue).toBe('[{"name":"antigravity","price":20,"category":"AI"}]');
    });

    it('should call findAllProducts method and return all saved data', () => {
        // 1. ARRANGE

        const mockProducts = [
            { name: 'antigravity', price: 20, category: 'AI' },
            { name: 'mouse', price: 200, category: 'Tech' },
            { name: 'popcorn gourmet', price: 90, category: 'Food' },
        ];

        // 2. ACTUAR
        mockProducts.forEach(product => {
            storage.addProduct(product);
        });

        const products = storage.findAllProducts()

        // 3. OBSERVAR
        expect(products.length).toBe(3);
    });

    it('should call findProductById and get the product searched by ID', () => {
        // 1. ARRANGE
        const mockProduct = { id: '123456', name: 'antigravity', price: 20, category: 'AI' };
        storage.addProduct(mockProduct);
        const mockProductId = mockProduct.id;

        // 2. ACTUAR
        const productSearchedById = storage.findProductById(mockProductId);

        // 3. OBSERVAR
        expect(productSearchedById).toEqual({ id: '123456', name: 'antigravity', price: 20, category: 'AI' });
    });

    it('should throw an error when findProductById does not find the product ID', () => {

        // ACT  & OBSERVE
        expect(() => {
            storage.findProductById('12345');
        }).toThrow("Product ID not finded.");
    });


})