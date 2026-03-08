import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ProductModel } from './ProductModel'


describe('ProductModel', () => {
    let storageMock;
    let productInstance;


    beforeEach(() => {
        storageMock = {
            addProduct: vi.fn(),
            findAll: () => [],
        }
        productInstance = new ProductModel(storageMock);
    });


    it('should throw error when product name is empty', () => {
        // 1. ARRANGE
        const mockProduct = { name: '', price: 100, category: 'tech' };

        // 2. ACTUAR & OBSERVAR (todo en uno)
        // Pasamos una función al expect, NO ejecutamos la función nosotros
        expect(() => {
            productInstance.addProduct(mockProduct);
        }).toThrow("Valid name must be provided.");
    });

    it('should throw an error when price is negative', () => {
        // 1. ARRANGE

        const mockProduct = { name: 'Juice', price: -100, category: 'Food' };
        // 2. ACTUAR

        // 3. OBSERVAR
        expect(() => {
            productInstance.addProduct(mockProduct);
        }).toThrow("Price must be positive.");
    });

    it('should throw an error when category is empty', () => {
        // 1. ARRANGE
        const mockProduct = { name: 'Juice', price: 100, category: '' };

        // 2. ACTUAR


        // 3. OBSERVAR
        expect(() => {
            productInstance.addProduct(mockProduct);
        }).toThrow("Category must be provided.");
    });

    it('should call storage.save when a valid product is added', () => {
        // 1. ARRANGE
        const mockProduct = { name: 'breakfast', price: 60, category: 'food' };

        // 2. ACTUAR
        productInstance.addProduct(mockProduct);

        // 3. OBSERVAR
        expect(storageMock.addProduct).toHaveBeenCalledWith(mockProduct)
    });


})