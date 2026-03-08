export class ProductModel {
    constructor(storage) {
        this.storage = storage
    }

    addProduct(product) {

        this.#validate(product);

        this.storage.addProduct(product);
    }

    findAllProducts() {
        this.storage.findAllProducts();
    }

    #validate(product) {

        if (product.name == null || product.name.trim() === "") throw new Error("Valid name must be provided.");

        if (product.price == null || product.price < 0) throw new Error("Price must be positive.");

        if (product.category == null || product.category.trim() === "") throw new Error("Category must be provided.");

    }

}