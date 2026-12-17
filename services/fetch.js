const section = document.getElementById('error')

/**
 * Hace una petición fetch al servidor y devuelve los datos en JSON
 *
 * @param {string} url - url de la petición
 * @param {Object} options - opciones del fetch
 * @return {Promise} - datos devueltos o null si falla
 */
export async function request(url, options={}) {
    try {
        const response = await fetch(url, options);

        if (!response.ok) throw new Error(`Error ${response.status} de la BBDD: ${response.statusText}`);

        const data = await response.json();
        // console.log(data);
        return data;

    } catch (error) {
        console.error(error)
        return null
    }
}