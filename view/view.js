/**
 * Clase para pintar los datos en la página
 *
 * @example
 * const vista = new View()
 * vista.renderErrorMessage("Error al cargar")
 */
export class View {

    /**
     * Constructor de View
     *
     * @constructor
     */
    constructor() {
        this.mensaje = document.getElementById('messages')
        this.total = document.getElementById('total')
        this.table = document.getElementById('store').getElementsByTagName('tbody')[0]
    }

    /**
     * Pinta un producto nuevo en la tabla
     *
     * @param {Product} prod - producto a mostrar
     */
    renderNewProduct(prod) {
        let newRow = this.table.insertRow()
        newRow.setAttribute('id', prod.getId)
        newRow.insertCell().textContent = prod.getId
        newRow.insertCell().textContent = prod.getName
        newRow.insertCell().textContent = prod.getUnits
        newRow.insertCell().textContent = prod.getPrice + " €"
        newRow.insertCell().textContent = prod.productImport() + " €"
        newRow.insertCell().innerHTML = `<span id="aumentaUnidad${prod.getId}"> ▲ </span> <span id="disminuyeUnidad${prod.getId}"> ▼ </span> <span id="modificaProducto${prod.getId}"> ✎ </span> <span id="eliminaProducto${prod.getId}"> ｘ </span>`
    }

    /**
     * Borra la fila de un producto de la tabla
     *
     * @param {number} productId - id del producto
     */
    renderDelProduct(productId) {
        const id = productId
        const rowToDelete = document.getElementById(id)

        if(rowToDelete){
            rowToDelete.remove()
        }
    }

    /**
     * Actualiza las unidades y el importe de un producto en la tabla
     *
     * @param {Product} prod - producto modificado
     */
    renderChangeStock(prod) {
        const row = document.getElementById(prod.getId)
        if (row) {
            row.cells[2].textContent = prod.getUnits
            row.cells[4].textContent = prod.productImport() + " €"
        }
    }

    /**
     * Actualiza los datos de un producto editado en la tabla
     *
     * @param {Product} prod - producto editado
     */
    renderEditProduct(prod) {
        const row = document.getElementById(prod.getId)
        if (row) {
            row.cells[1].textContent = prod.getName
            row.cells[2].textContent = prod.getUnits
            row.cells[3].textContent = prod.getPrice + " €"
            row.cells[4].textContent = prod.productImport() + " €"
        }
    }

    /**
     * Muestra un mensaje de error durante 3 segundos
     *
     * @param {string} message - texto del error
     */
    renderErrorMessage(message) {        
        const errorDiv = document.createElement('div')
        errorDiv.className = 'col-sm-12 alert alert-danger'
        errorDiv.innerHTML = `
            <span>${message}</span>
            <button type="button" class="btn-close"></button>
        `
        const boton = errorDiv.querySelector('.btn-close')
        boton.addEventListener('click', () => {
            errorDiv.remove()
        })
        // Mostrar la caja
        this.mensaje.append(errorDiv)

        setTimeout(()=>{
            this.mensaje.innerHTML=""
        },3000)
    }
}