import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageService } from '../services/LocalStorageService';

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
            { name: 'popcorn gourmet', price: 90, category: 'Food' }
        ];

        // 2. ACTUAR
        mockProducts.forEach((product) => {
            storage.addProduct(product);
        });

        const products = storage.findAllProducts();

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
        expect(productSearchedById).toEqual({
            id: '123456',
            name: 'antigravity',
            price: 20,
            category: 'AI'
        });
    });

    it('should throw an error when findProductById does not find the product ID', () => {
        // ACT  & OBSERVE
        expect(() => {
            storage.findProductById('12345');
        }).toThrow('Product ID not found.');
    });

    it('should call findProductByCategory and get products filtered by category', () => {
        // 1. ARRANGE
        const mockProducts = [
            { name: 'antigravity', price: 20, category: 'IDE' },
            { name: 'mouse', price: 200, category: 'Tech' },
            { name: 'popcorn gourmet', price: 90, category: 'Food' },
            { name: 'coaxial cable', price: 90, category: 'Tech' },
            { name: 'chiles enogada', price: 90, category: 'Food' },
            { name: 'vs code', price: 90, category: 'IDE' }
        ];

        // 2. ACTUAR
        mockProducts.forEach((product) => {
            storage.addProduct(product);
        });

        const products = storage.findProductByCategory('IDE');

        // 3. OBSERVAR
        expect(products).toEqual([
            { name: 'antigravity', price: 20, category: 'IDE' },
            { name: 'vs code', price: 90, category: 'IDE' }
        ]);
    });

    it('should throw an error when findProductByCategory does not find the product category', () => {
        // ACT  & OBSERVE
        expect(() => {
            storage.findProductByCategory('Tools');
        }).toThrow('Product category not found.');
    });

    it('should call deleteProduct an delete product by ID', () => {
        // 1. ARRANGE
        const mockProduct = { id: '123456', name: 'antigravity', price: 20, category: 'AI' };

        // 2. ACTUAR
        storage.addProduct(mockProduct);
        storage.deleteProduct('123456');

        // 3. OBSERVAR
        const products = storage.findAllProducts();
        expect(products.length).toBe(0);
    });

    it('should throw an error when deleteProduct does not find the product id', () => {
        // ACT  & OBSERVE
        expect(() => {
            storage.deleteProduct('Tools');
        }).toThrow('Product not found.');
    });

    it('should call editProduct an edit name property', () => {
        // 1. ARRANGE
        const mockProduct = { id: '123456', name: 'antigravity', price: 20, category: 'AI' };
        const updatedMockProduct = { id: '123456', name: 'Claude', price: 20, category: 'AI' };

        // 2. ACTUAR
        storage.addProduct(mockProduct);
        storage.editProduct('123456', { name: 'Claude' });

        const editedProduct = storage.findAllProducts().find((p) => p.id === '123456');

        // 3. OBSERVAR
        expect(editedProduct.name).toBe('Claude');
        expect(editedProduct).toEqual(updatedMockProduct);
    });

    it('should throw an error when editProduct does not find the product to be edited', () => {
        const updatedMockProduct = { id: '123456', name: 'Claude', price: 20, category: 'AI' };
        // ACT  & OBSERVE
        expect(() => {
            storage.editProduct('111', updatedMockProduct);
        }).toThrow('Product not found.');
    });
});
