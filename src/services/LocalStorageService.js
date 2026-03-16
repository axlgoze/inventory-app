/**
 * Service to manage products within the browser's localStorage.
 */
export class LocalStorageService {
    /**
     * Adds a new product to the local storage.
     * @param {Object} product - The product object to save.
     */
    addProduct(product) {
        let products = this.#getSavedData('products');
        // Paso 2: agregar el nuevo producto al array
        products.push(product);
        // Paso 3: guardar el array actualizado
        localStorage.setItem('products', JSON.stringify(products));
    }

    /**
     * Retrieves saved data from local storage by key.
     * @private
     * @param {string} localStorageKey - The key corresponding to the data in local storage.
     * @returns {Array<Object>} The parsed array of items, or an empty array if none exist.
     */
    #getSavedData(localStorageKey) {
        // Paso 1: recuperar productos existentes
        const collection = localStorage.getItem(localStorageKey);
        return collection ? JSON.parse(collection) : [];
    }

    /**
     * Retrieves all products from local storage.
     * @returns {Array<Object>} An array of all stored products.
     */
    findAllProducts() {
        let products = this.#getSavedData('products');
        return products;
    }

    /**
     * Finds a specific product by its ID.
     * @param {string|number} productId - The unique identifier of the product.
     * @returns {Object} The product object matching the ID.
     * @throws {Error} If the product with the given ID is not found.
     */
    findProductById(productId) {
        let products = this.#getSavedData('products');
        const productSearchedById = products.find((product) => product.id === productId);
        if (productSearchedById == null) throw new Error('Product ID not found.');
        return productSearchedById;
    }

    /**
     * Finds products belonging to a specific category.
     * @param {string} category - The category to filter products by.
     * @returns {Array<Object>} An array of products matching the category.
     * @throws {Error} If no products are found for the given category.
     */
    findProductByCategory(category) {
        let products = this.#getSavedData('products');
        const productsByCategory = products.filter((product) => product.category === category);
        if (productsByCategory.length === 0) throw new Error('Product category not found.');
        return productsByCategory;
    }

    /**
     * Deletes a product by its ID.
     * @param {string|number} productId - The ID of the product to delete.
     * @throws {Error} If the product cannot be found.
     */
    deleteProduct(productId) {
        let products = this.#getSavedData('products');
        const index = products.findIndex((product) => product.id === productId);
        if (index === -1) throw new Error('Product not found.');
        products.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(products));
    }

    editProduct(productId, changes) {
        let products = this.#getSavedData('products');
        const index = products.findIndex((product) => product.id === productId);
        if (index === -1) throw new Error('Product not found.');

        products[index] = {
            ...products[index],
            ...changes
        };
        localStorage.setItem('products', JSON.stringify(products));
    }
}
