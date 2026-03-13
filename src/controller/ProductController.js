export class ProductController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }


    addProduct(product) {
        let result;
        try {
            result = this.model.addProduct(product);
            this.view.updateDOM(result);
        } catch (error) {
            this.view.showErrorMessage(error.message)
        }
    }

    editProduct(productId, changes) {
        let result;
        try {
            result = this.model.editProduct(productId, changes);
            this.view.updateDOM(result);
        } catch (error) {
            // Thrown when productId is not found: "Product not found."
            this.view.showErrorMessage(error.message)
        }
    }

    deleteProduct(productId) {
        let result;
        try {
            result = this.model.deleteProduct(productId);
            this.view.updateDOM(result);
        } catch (error) {
            // Thrown when productId is not found: "Product not found."
            this.view.showErrorMessage(error.message)
        }
    }

    findProductById(productId) {
        let result;
        try {
            result = this.model.findProductById(productId);
            this.view.updateDOM(result);
        } catch (error) {
            // Thrown when productId is not found: "Product ID not found."
            this.view.showErrorMessage(error.message)
        }
    }

    findProductByCategory(category) {
        let result;
        try {
            result = this.model.findProductByCategory(category);
            this.view.updateDOM(result);
        } catch (error) {
            // Thrown when no products match category: "Product category not found."
            this.view.showErrorMessage(error.message)
        }
    }

    findAllProducts() {
        const result = this.model.findAllProducts();
        this.view.updateDOM(result);
    }































} // end class