/**
 * Class representing the product model for business logic.
 */
export class ProductModel {
    /**
     * Creates a new ProductModel.
     * @param {Object} storage - The storage service handling data persistence.
     */
    constructor(storage) {
        this.storage = storage;
    }

    /**
     * Validates and adds a new product via the storage service.
     * @param {Object} product - The product object to add.
     * @param {string} product.name - The name of the product.
     * @param {number} product.price - The price of the product.
     * @param {string} product.category - The category of the product.
     * @throws {Error} If the product properties are invalid.
     */
    addProduct(product) {
        this.#validate(product);

        this.storage.addProduct(product);
    }

    // editProduct(productId, changes) {
    //     this.storage.editProduct(productId, changes);
    // }

    /**
     * Retrieves all products from the storage.
     */
    findAllProducts() {
        this.storage.findAllProducts();
    }

    /**
     * Validates the provided product properties.
     * @private
     * @param {Object} product - The product to validate.
     * @throws {Error} If name, price, or category is invalid.
     */
    #validate(product) {
        if (product.name == null || product.name.trim() === '')
            throw new Error('Valid name must be provided.');

        if (product.price == null || product.price < 0) throw new Error('Price must be positive.');

        if (product.category == null || product.category.trim() === '')
            throw new Error('Category must be provided.');
    }
}
