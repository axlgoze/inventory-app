import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ProductController } from './ProductController'
import { ProductModel } from '../model/ProductModel';


describe('ProductController', () => {
    let mockModel;
    let mockView;
    let controller;

    beforeEach(() => {
        mockView = {
            updateDOM: vi.fn(),
            showErrorMessage: vi.fn(),

        }
        mockModel = {
            addProduct: vi.fn(),
            editProduct: vi.fn(),
            deleteProduct: vi.fn(),
            findProductById: vi.fn(),
            findProductByCategory: vi.fn(),
            findAllProducts: vi.fn()
        };
        controller = new ProductController(mockModel, mockView);
    });


    it('when addProduct is called, Should call model with product then call the View to update', () => {
        // 1. ARRANGE
        const mockProduct = { name: 'antigravity', price: 20, category: 'AI' };

        // 2. ACTUAR
        controller.addProduct(mockProduct);

        // 3. OBSERVAR
        expect(mockModel.addProduct).toHaveBeenCalledWith(mockProduct)
        expect(mockView.updateDOM).toHaveBeenCalled();
    });

    it('When editProduct is called, Should call model with the product ID and its changes, then update DOM', () => {
        // 1. ARRANGE
        const mockProduct = { id: '123', name: 'antigravity', price: 20, category: 'AI' };

        // 2. ACTUAR
        controller.editProduct('123', { price: 55 })

        // 3. OBSERVAR
        expect(mockModel.editProduct).toHaveBeenCalledWith('123', { price: 55 })
        expect(mockView.updateDOM).toHaveBeenCalled();
    });


    it('When deleteProduct is called, Should call model with the product ID, then update DOM', () => {
        // 1. ARRANGE
        const mockProduct = { id: '123', name: 'antigravity', price: 20, category: 'AI' };

        // 2. ACTUAR
        controller.deleteProduct('123')

        // 3. OBSERVAR
        expect(mockModel.deleteProduct).toHaveBeenCalledWith('123')
        expect(mockView.updateDOM).toHaveBeenCalled();
    });

    it('When findProductById is called, Should call model with the product ID, then update DOM', () => {
        // 1. ARRANGE
        const mockProduct = { id: '123', name: 'antigravity', price: 20, category: 'AI' };

        // 2. ACTUAR
        controller.findProductById('123')

        // 3. OBSERVAR
        expect(mockModel.findProductById).toHaveBeenCalledWith('123')
        expect(mockView.updateDOM).toHaveBeenCalled();
    });

    it('When findProductByCategory is called, Should call model with the product CAT, then update DOM', () => {
        // 1. ARRANGE
        const mockProduct = { id: '123', name: 'antigravity', price: 20, category: 'AI' };

        // 2. ACTUAR
        controller.findProductByCategory('AI')

        // 3. OBSERVAR
        expect(mockModel.findProductByCategory).toHaveBeenCalledWith('AI')
        expect(mockView.updateDOM).toHaveBeenCalled();
    });

    it('When findAllProducts is called, Should call model with the product ID, then update DOM', () => {

        // 2. ACTUAR
        controller.findAllProducts()

        // 3. OBSERVAR
        expect(mockModel.findAllProducts).toHaveBeenCalledWith()
        expect(mockView.updateDOM).toHaveBeenCalled();
    });


    it('should show an error message in the view when name is empty', () => {
        // 1. ARRANGE
        mockModel.addProduct.mockImplementation(() => {
            throw new Error("Valid name must be provided.")
        })

        const mockName = { name: '' };

        // 2. ACT
        controller.addProduct(mockName);

        // 3. ASSERT
        expect(mockView.showErrorMessage).toHaveBeenCalledWith("Valid name must be provided.");
    });

    it('should show an error message in the view when price is negative', () => {
        // 1. ARRANGE
        mockModel.addProduct.mockImplementation(() => {
            throw new Error("Price must be positive.")
        })

        const mockPrice = { price: -500 };

        // 2. ACT
        controller.addProduct(mockPrice);

        // 3. ASSERT
        expect(mockView.showErrorMessage).toHaveBeenCalledWith("Price must be positive.");
    });

    it('should show an error message in the view when category is empty', () => {
        // 1. ARRANGE
        mockModel.addProduct.mockImplementation(() => {
            throw new Error("Category must be provided.")
        })

        const mockCategory = { price: -500 };

        // 2. ACT
        controller.addProduct(mockCategory);

        // 3. ASSERT
        expect(mockView.showErrorMessage).toHaveBeenCalledWith("Category must be provided.");
    });

});