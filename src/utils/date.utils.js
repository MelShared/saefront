/**
 * Obtiene la fecha y hora actual en el formato yyyy-mm-dd --:--.
 * @returns {string} Fecha y hora actual en formato yyyy-mm-dd --:--.
 */
export function getCurrentDateTime() {
    const now = new Date();
  
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
  
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }