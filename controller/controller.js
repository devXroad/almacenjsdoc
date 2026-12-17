import { View } from "../view/view.js";
import { Store } from "../model/Store.js"
import { Product } from "../model/Product.js";
import { request } from "../services/fetch.js";

const BASEURL = 'http://localhost:3000/products/'

/**
 * Controlador que conecta el almacén, la vista y el servidor
 *
 * @example
 * const storeApp = new Controller()
 * storeApp.getAllProducts()
 */
export class Controller {

    /**
     * Constructor de Controller
     *
     * @constructor
     */
    constructor() {
        this.store = new Store(1)
        this.view = new View()
    }

    /**
     * Añade un producto nuevo al servidor, al almacén y a la tabla
     *
     * @param {Object} producto - datos del producto (name, price, units)
     */
    async addProductToStore({ name, price, units }) {
        if (!name || !price) {
            this.view.renderErrorMessage('Falta información para dar de alta un nuevo producto')
            return
        }

        try {
            const options = {
                method: 'POST',
                headers: { 'Content-type': 'application/json' },
                body: JSON.stringify({ name: name, price: price, units: units })
            }

            const prodServidor = await request(BASEURL, options)

            // Si la petición va bien, se añade al Store y a la Vista con el id que devuelve el servidor
            if (prodServidor) {
                const newProd = this.store.addProduct(prodServidor.id, prodServidor.name, prodServidor.price, prodServidor.units)
                this.view.renderNewProduct(newProd)

                document.getElementById('aumentaUnidad' + newProd.getId).addEventListener('click', () => { this.changeProductStock({ productId: newProd.getId, amount: +1 }) })
                document.getElementById('disminuyeUnidad' + newProd.getId).addEventListener('click', () => { this.changeProductStock({ productId: newProd.getId, amount: -1 }) })
                document.getElementById('eliminaProducto' + newProd.getId).addEventListener('click', () => { this.deleteProductFromStore(newProd.getId) })
                document.getElementById('modificaProducto' + newProd.getId).addEventListener('click', () => { this.cambiaInformacionProd(newProd.getId) })
            }

        } catch (error) {
            this.view.renderErrorMessage('Error al añadir el producto')
        }
    }

    /**
     * Elimina un producto del servidor, del almacén y de la tabla
     *
     * @param {number} productId - id del producto a borrar
     */
    async deleteProductFromStore(productId) {
        const id = productId
        const productToDelete = this.store.findProduct(id)

        if (!productToDelete) {
            this.view.renderErrorMessage('No se ha encontrado ningún producto asociado con el ID de producto introducido')

        } else {
            const firstConfirm = window.confirm(`Se va a proceder a la eliminación del producto: ${productToDelete.getId} - ${productToDelete.getName}. ¿Desea continuar? `)

            if (!firstConfirm) {
                return
            }

            if (productToDelete.getUnits > 0) {
                const secondConfirm = window.confirm(`El producto ${productToDelete.getId} tiene ${productToDelete.getUnits} unidades en el almacén. Si continúa con la operación, desaparecerán también las unidades. ¿Confirma la eliminación del producto?`)

                if (!secondConfirm) {
                    return
                }

            }

            try {
                const options = {
                    method: 'DELETE',
                    headers: { 'Content-type': 'application/json' }
                }
                const prodBorrado = await request(BASEURL + id, options)
                if (prodBorrado) {
                    this.store.delProduct(id)
                    this.view.renderDelProduct(id)
                }
            } catch (error) {
                this.view.renderErrorMessage('Error al eliminar el producto')
            }

    }
}

    /**
     * Cambia el stock de un producto en el servidor y en la vista
     *
     * @param {Object} datos - objeto con productId y amount
     */
    async changeProductStock({ productId, amount }) {
        const id = productId
        const units = Number(amount)

        const productToMod = this.store.findProduct(id)

        if (!productToMod) {
            this.view.renderErrorMessage('No se ha encontrado ningún producto asociado con el ID de producto introducido')
        } else {
            try {
                const nuevasUnidades = productToMod.getUnits + units
                if (nuevasUnidades < 0) {
                    this.view.renderErrorMessage('No se puede modificar el stock: las unidades no pueden ser en negativo')
                    return
                }

                const options = {
                    method: 'PATCH',
                    headers: { 'Content-type': 'application/json' },
                    body: JSON.stringify({ units: nuevasUnidades })
                }

                const prodModificado = await request(BASEURL + id, options)

                if (prodModificado) {
                    const updatedProduct = this.store.changeProductUnits(id, units)
                    this.view.renderChangeStock(updatedProduct)
                }

            } catch (error) {
                this.view.renderErrorMessage('Error al modificar el stock del producto')
            }
        }
    }

    /**
     * Modifica los datos de un producto en el servidor, almacén y vista
     *
     * @param {Object} productData - datos actualizados del producto
     */
    async changeProductInStore(productData) {
        const id = productData?.id ?? productData?.productId
        const productToMod = this.store.findProduct(id)

        if (!productToMod) {
            this.view.renderErrorMessage('No se ha encontrado ningún producto asociado con el ID de producto introducido')
        } else {
            try {
                const options = {
                    method: 'PATCH',
                    headers: { 'Content-type': 'application/json' },
                    body: JSON.stringify({
                        name: productData.name,
                        price: Number(productData.price),
                        units: Number(productData.units)
                    })
                }

                const prodModificado = await request(BASEURL + id, options)

                if (prodModificado) {
                    if (productData.name !== undefined) {
                        productToMod.setName = productData.name
                    }
                    if (productData.price !== undefined) {
                        productToMod.setPrice = Number(productData.price)
                    }
                    if (productData.units !== undefined) {
                        productToMod.setUnits = Number(productData.units)
                    }

                    this.view.renderEditProduct(productToMod)
                }

            } catch (error) {
                this.view.renderErrorMessage('Error al modificar el producto en el almacén')
            }
        }
    }

/**
 * Carga los datos de un producto en el formulario para editarlo
 *
 * @param {number} productId - id del producto
 */
cambiaInformacionProd(productId) {
    const prod = this.store.findProduct(productId)
    if (prod) {
        document.getElementById('newprod-id').value = prod.getId
        document.getElementById('newprod-id').readOnly = true
        document.getElementById('newprod-name').value = prod.getName
        document.getElementById('newprod-price').value = prod.getPrice
        document.getElementById('newprod-units').value = prod.getUnits
    }
}

    /**
     * Carga todos los productos del servidor y los muestra en la tabla
     */
    async getAllProducts() {
    const products = await request(BASEURL)

    if (products) {
        for (const prod of products) {
            // guardar en el Store y mostrar en la tabla
            const newProd = this.store.addProduct(prod.id, prod.name, prod.price, prod.units)
            this.view.renderNewProduct(newProd)

            document.getElementById('aumentaUnidad' + newProd.getId).addEventListener('click', () => { this.changeProductStock({ productId: newProd.getId, amount: +1 }) })
            document.getElementById('disminuyeUnidad' + newProd.getId).addEventListener('click', () => { this.changeProductStock({ productId: newProd.getId, amount: -1 }) })
            document.getElementById('eliminaProducto' + newProd.getId).addEventListener('click', () => { this.deleteProductFromStore(newProd.getId) })
            document.getElementById('modificaProducto' + newProd.getId).addEventListener('click', () => { this.cambiaInformacionProd(newProd.getId) })
        }
    }
}
}