/**
 * Clase para crear productos
 *
 * @example
 * let p = new Product(1, "Teclado", 25, 10)
 * console.log(p.getName)
 */
export class Product {

    //Propiedades
    id = 0
    name = ''
    price = 0
    units

    /**
     * Constructor de Product
     *
     * @constructor
     * @param {number} id - id del producto
     * @param {string} name - nombre del producto
     * @param {number} price - precio del producto
     * @param {number} units - unidades en stock
     */
    constructor(id = 0, name = '', price = 0, units) {
        this.id = id
        this.name = name
        this.price = price
        this.units = units
    }

    /**
     * Devuelve el id del producto
     *
     * @readonly
     * @return {number} - id del producto
     */
    get getId() {
        return this.id
    }

    /**
     * Devuelve el nombre del producto
     *
     * @readonly
     * @return {string} - nombre del producto
     */
    get getName() {
        return this.name
    }

    /**
     * Devuelve el precio del producto
     *
     * @readonly
     * @return {number} - precio del producto
     */
    get getPrice() {
        return this.price
    }

    /**
     * Devuelve las unidades del producto
     *
     * @readonly
     * @return {number} - unidades del producto
     */
    get getUnits() {
        return this.units
    }

    /**
     * Asigna el id del producto
     *
     * @param {number} id - id del producto
     */
    set setId(id = 0) {
        this.id = id
    }

    /**
     * Asigna el nombre del producto
     *
     * @param {string} name - nombre del producto
     */
    set setName(name = '') {
        this.name = name
    }

    /**
     * Asigna el precio del producto
     *
     * @param {number} price - precio del producto
     */
    set setPrice(price = 0) {
        this.price = price
    }

    /**
     * Asigna las unidades del producto
     *
     * @param {number} units - unidades del producto
     */
    set setUnits(units = 0) {
        this.units = units
    }

    /**
     * Suma o resta unidades al producto
     *
     * @param {number} units - unidades a cambiar
     * @return {boolean} - true si se actualiza
     */
    changeUnits(units = 0) {
        this.units = this.units + units
        return true;
    }

    /**
     * Calcula el importe total del producto
     *
     * @return {number} - precio por unidades
     */
    productImport() {
        return this.price * this.units
    }

    /**
     * Pasa los datos del producto a texto
     *
     * @return {string} - texto con los datos del producto
     */
    toString() {
        return `${this.name} (${this.units}): ${this.price.toFixed(2)} €/u => ${this.productImport().toFixed(2)} €`
    }

}