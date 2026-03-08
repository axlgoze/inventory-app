export class LocalStorageService {

    addProduct(product) {
        let products = this.#getSavedData('products');
        // Paso 2: agregar el nuevo producto al array
        products.push(product);
        // Paso 3: guardar el array actualizado
        localStorage.setItem('products', JSON.stringify(products));
    }

    #getSavedData(localStorageKey) {
        // Paso 1: recuperar productos existentes
        const collection = localStorage.getItem(localStorageKey);
        return collection ? JSON.parse(collection) : []
    }

    findAllProducts() {
        let products = this.#getSavedData('products');
        return products;
    }

    findProductById(productId) {
        let products = this.#getSavedData('products');
        const productSearchedById = products.find(product => product.id === productId);
        if (productSearchedById == null) throw new Error("Product ID not finded.");
        return productSearchedById;
    }

}