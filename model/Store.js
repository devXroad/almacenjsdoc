import { Product } from "./Product.js";

/**
 * Clase para el almacén de productos
 *
 * @example
 * let almacen = new Store(1)
 * almacen.addProduct(1, "Ratón", 15, 20)
 */
export class Store {

    //Parámetros
    id = 0
    products = []
    lastProductId = 0

    /**
     * Constructor de Store
     *
     * @constructor
     * @param {number} id - id del almacén
     */
    constructor(id) {
        this.id = id
        this.products = []
        this.lastProductId = 0
    }

    /**
     * Devuelve el id del almacén
     *
     * @readonly
     * @return {number} - id del almacén
     */
    get getId() {
        return this.id
    }

    /**
     * Devuelve la lista de productos
     *
     * @readonly
     * @return {Array} - array de productos
     */
    get getProducts() {
        return this.products
    }

    /**
     * Asigna el id del almacén
     *
     * @param {number} id - id del almacén
     */
    set setId(id) {
        this.id = id
    }

    /**
     * Busca un producto por su id
     *
     * @param {number} productId - id del producto
     * @return {Product} - producto encontrado
     */
    findProduct(productId) {
        return this.products.find(product => productId === product.id)
    }

    /**
     * Crea y añade un producto al almacén
     *
     * @param {number} id - id del producto
     * @param {string} name - nombre del producto
     * @param {number} price - precio del producto
     * @param {number} units - unidades del producto
     * @return {Product} - producto añadido
     */
    addProduct(id, name, price, units) {
        const newProduct = new Product(id, name, price, units)
        this.products.push(newProduct)
        return newProduct
    }

    /**
     * Borra un producto del almacén por su id
     *
     * @param {number} productId - id del producto a borrar
     * @return {Array} - producto borrado
     */
    delProduct(productId) {
        const indexProductToDelete = this.products.findIndex(product => productId === product.id)
        return this.products.splice(indexProductToDelete, 1)
    }

    /**
     * Cambia las unidades de un producto
     *
     * @param {number} productId - id del producto
     * @param {number} amount - unidades a sumar o restar
     * @return {Product} - producto actualizado
     */
    changeProductUnits(productId, amount) {
        const productToChange = this.findProduct(productId)
        productToChange.changeUnits(amount)
        return productToChange
    }

    /**
     * Calcula el importe total del almacén
     *
     * @return {string} - importe total con 2 decimales
     */
    totalImport() {
        return this.products.reduce((sum, product) => sum + product.productImport(), 0).toFixed(2)
    }

    /**
     * Devuelve los productos con menos unidades que las indicadas
     *
     * @param {number} numUnits - número mínimo de unidades
     * @return {Array} - productos con poco stock
     */
    underStock(numUnits) {
        return this.products.filter(product => product.units < numUnits)
    }

    /**
     * Ordena los productos por unidades de mayor a menor
     *
     * @return {Array} - array ordenado por unidades
     */
    orderByUnits() {
        const arrayOrderByUnits = [...this.products]
        return arrayOrderByUnits.sort((prod1, prod2) => prod2.getUnits - prod1.getUnits)
    }

    /**
     * Ordena los productos alfabéticamente por nombre
     *
     * @return {Array} - array ordenado por nombre
     */
    orderByName() {
        const arrayOrderByName = [...this.products]
        return arrayOrderByName.sort((prod1, prod2) => prod1.getName.localeCompare(prod2.getName))
    }

}