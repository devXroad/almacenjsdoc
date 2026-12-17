import { Controller } from "./controller/controller.js"

const storeApp = new Controller()

const form = document.getElementById('newProd')
const inputs = document.querySelectorAll('input[name]')

// Eventos de los formularios


document.addEventListener('DOMContentLoaded', (event) => {
    storeApp.getAllProducts()// carga al abrir la pagina
    document.getElementById('newProd').addEventListener('submit', anadirProducto)
    document.getElementById('newProd').addEventListener('reset', () => {
        document.getElementById('newprod-id').readOnly = false
    })
})


/**
 * Añade o edita un producto al enviar el formulario
 *
 * @param {Event} event - evento submit
 */
function anadirProducto(event) {
    event.preventDefault();

    for (const input of inputs) {
    validarCampo(input)
    }

    if (!form.checkValidity()) {
        return
    }

    const inputId = document.getElementById('newprod-id')
    const id = Number(inputId.value)
    const name = document.getElementById('newprod-name').value
    const price = Number(document.getElementById('newprod-price').value)
    const units = Number(document.getElementById('newprod-units').value)
    if (inputId.value !== '') {
        storeApp.changeProductInStore({ id: id, name: name, price: price, units: units })
    } else {
        storeApp.addProductToStore({ name: name, price: price, units: units })
    }
    event.target.reset()
}

/**
 * Elimina un producto al enviar el formulario
 *
 * @param {Event} event - evento submit
 */
function eliminarProducto(event) {
    event.preventDefault()
    const id = Number(document.getElementById('delProd-id').value)
    storeApp.deleteProductFromStore(id)
    event.target.reset()
}

/**
 * Cambia el stock de un producto al enviar el formulario
 *
 * @param {Event} event - evento submit
 */
function modificarStock(event) {
    event.preventDefault()
    const productId = Number(document.getElementById('modProd-id').value)
    const amount = Number(document.getElementById('modProd-units').value)
    storeApp.changeProductStock({ productId, amount })
    event.target.reset()
}

/**
 * Valida un input y muestra el error en su span
 *
 * @param {HTMLElement} input - campo a validar
 */
function validarCampo(input){
    if(input.id){
        const spanError = form.querySelector(`#${input.id} + span`)
    
        if(spanError){
            //spanError.textContent = input.validationMessage; //mensaje estandar
            spanError.textContent = customErrorValidationMessage(input); //mensaje personalizado
        }
    }
}

/**
 * Devuelve el mensaje de error personalizado para un input
 *
 * @param {HTMLElement} input - campo a comprobar
 * @return {string} - mensaje de error
 */
function customErrorValidationMessage(input) {
    if (input.checkValidity()) {
        return ''
    }
    if (input.validity.valueMissing) {
        return 'El campo es obligatorio'
    }
    if (input.validity.patternMismatch) {
        return 'El valor introducido no cumple con lo pedido'
    }
    if (input.validity.rangeUnderflow) {
        return `El valor mínimo es ${input.min}`
    }
    if (input.validity.rangeOverflow) {
        return `El valor máximo es ${input.max}`
    }
    if (input.validity.tooShort) {
        return `Debes introducir al menos ${input.minLength} caracteres`
    }
    if (input.validity.tooLong) {
        return `Debes introducir como máximo ${input.maxLength} caracteres`
    }
    return 'Error en el campo'
}