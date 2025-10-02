/* Objetivo
Ejercicio 1

Escribir en el archivo un mensaje de inicio cada vez que el programa se ejecuta, con la fecha y hora actual en el formato:

[YYYY-MM-DD HH:MM:SS] - Inicio del programa
Simular la ejecución de una tarea que tarda 5 segundos. Mientras la tarea se ejecuta, escribir en log.txt:

[YYYY-MM-DD HH:MM:SS] - Ejecutando tarea...
Cuando la tarea finaliza, escribir en log.txt:

[YYYY-MM-DD HH:MM:SS] - Tarea completada
 */

const fs = require("fs");
const path = require("path");

// Ruta al archivo log.txt
const logFile = path.join(__dirname, "log.txt");

// Función para obtener la fecha/hora formateada
function getTimestamp() {
    const now = new Date();
    return now.toISOString().replace("T", " ").split(".")[0];
}

// Función para escribir en el log
function writeLog(message) {
    const logMessage = `[${getTimestamp()}] - ${message}\n`;
    fs.appendFileSync(logFile, logMessage, "utf8");
}

// Inicio del programa
writeLog("Inicio del programa");

// Simulación de tarea (5 segundos)
writeLog("Ejecutando tarea...");
setTimeout(() => {
    writeLog("Tarea completada");
    console.log("Tarea terminada, revisa log.txt");
}, 5000);

/* Desarrollar un programa en Node.js que realice las siguientes operaciones utilizando el módulo `fs`:

1. Crear un archivo llamado `datos.txt` y escribir en él el siguiente contenido:
```
Nombre: [Tu Nombre]
Edad: [Tu Edad]
Carrera: [Tu Carrera]
```

2. Leer el archivo `datos.txt` e imprimir su contenido en la consola.

3. Agregar al final del archivo la fecha y hora actuales en el siguiente formato:
```
Fecha de modificación: [YYYY-MM-DD HH:MM:SS]
```

4. Renombrar el archivo `datos.txt` a `informacion.txt`.

5. Eliminar el archivo `informacion.txt` tras 10 segundos de haber sido renombrado.
 */


const nombre = "Fausto"
const edad = 19
const carrera = "Programación"

fs.appendFile(
    "datos.txt",
    `\n
    Nombre: ${nombre}\n
    Edad: ${edad}\n
    Carrera: ${carrera}\n`,
    (err) => {
        if (err) return console.log(err);
        console.log("Datos agregados correctamente");
    }
);

fs.readFile("datos.txt","utf-8",(err,data)=>{
    if (err) return console.error("Error leyendo:", err);
    console.log("Contenido (async):", data);
    const now = new Date();
    console.log(now.toISOString().replace("T", " ").split(".")[0])
})

fs.rename("datos.txt", "informacion.txt", (err) => {
    if (err) {
        console.error("Error al renombrar:", err);
        return;
    }
    console.log("Archivo renombrado a informacion.txt");

    // 2. Esperar 10 segundos y eliminarlo
    setTimeout(() => {
        fs.unlink("informacion.txt", (err) => {
        if (err) {
            console.error("Error al eliminar:", err);
            return;
        }
        console.log("Archivo informacion.txt eliminado");
        });
    }, 10000); 
    });

const contactoNuevo = [
    {
        "nombre":"Fausto",
        "telefono":"261000000",
        "email":"example@gmail.com"
    }
]


/* Ejercicio 3

Instrucciones:
Crear un archivo llamado contactos.json con el siguiente contenido inicial:
[
    {
        "nombre": "Juan Pérez",
        "telefono": "123-456-7890",
        "email": "juan@example.com"
    }
]
Crear una función en Node.js que agregue un nuevo contacto al archivo contactos.json. El contacto debe ser un objeto con los siguientes campos:
{
    "nombre": "[Tu Nombre]",
    "telefono": "[Tu Teléfono]",
    "email": "[Tu Email]"
}
crear una funcion para Leer y mostrar en la consola todos los contactos almacenados en contactos.json.

Agregar una función que elimine un contacto dado su nombre.

// Código de prueba
agregarContacto('Carlos López', '987-654-3210', 'carlos@example.com');
mostrarContactos();
eliminarContacto('Juan Pérez');
mostrarContactos();
 */

const archivo = path.join(__dirname, "contactos.json");

// 📍 Función para leer contactos desde el archivo
function leerContactos() {
    try {
        const data = fs.readFileSync(archivo, "utf8");
        return JSON.parse(data);
    } catch (err) {
        console.error("Error leyendo el archivo:", err);
        return [];
    }
}

// 📍 Función para guardar contactos en el archivo
function guardarContactos(contactos) {
    try {
        fs.writeFileSync(archivo, JSON.stringify(contactos, null, 4), "utf8");
    } catch (err) {
        console.error("Error guardando el archivo:", err);
    }
}

// 📍 Agregar un contacto
function agregarContacto(nombre, telefono, email) {
    const contactos = leerContactos();
    contactos.push({ nombre, telefono, email });
    guardarContactos(contactos);
    console.log(`✅ Contacto ${nombre} agregado`);
}

// 📍 Mostrar todos los contactos
function mostrarContactos() {
    const contactos = leerContactos();
    console.log("📒 Lista de contactos:");
    contactos.forEach((c, i) => {
        console.log(`${i + 1}. ${c.nombre} - ${c.telefono} - ${c.email}`);
    });
}

// 📍 Eliminar un contacto por nombre
function eliminarContacto(nombre) {
    let contactos = leerContactos();
    const longitudAntes = contactos.length;

    contactos = contactos.filter(c => c.nombre !== nombre);

    if (contactos.length === longitudAntes) {
        console.log(`⚠️ No se encontró el contacto con nombre: ${nombre}`);
    } else {
        guardarContactos(contactos);
        console.log(`🗑️ Contacto ${nombre} eliminado`);
    }
}

agregarContacto("Carlos López", "987-654-3210", "carlos@example.com");
mostrarContactos();
eliminarContacto("Juan Pérez");
mostrarContactos();

/* Ejercicio 4
Desarrollar un programa en Node.js que:
1.	Reciba como argumento el nombre de un archivo de texto.
2.	Lea el contenido del archivo y cuente cuántas veces aparece una palabra específica (también pasada como argumento).
3.	Imprima en consola el número de apariciones de la palabra.
Ejemplo de uso:
node contadorPalabras.js archivo.txt palabras

archivo.txt
Hola mundo, este es un ejemplo de conteo de palabras en un archivo.
Este archivo contiene palabras repetidas. Palabras, palabras y más palabras.

Salida esperada (si la palabra aparece 5 veces en el archivo):
La palabra "palabras" aparece 5 veces en el archivo "archivo.txt".

 */


// 📍 Obtener argumentos desde la consola
// process.argv[0] -> ruta de node
// process.argv[1] -> ruta del archivo js
// process.argv[2] -> nombre del archivo de texto
// process.argv[3] -> palabra a buscar


const [, , archivoA, palabra] = process.argv;

if (!archivoA || !palabra) {
    console.log("❌ Uso correcto: node contadorPalabras.js <archivo> <palabra>");
    process.exit(1);
}

// 📍 Ruta absoluta del archivo
const rutaArchivo = path.join(__dirname, archivoA);

// 📍 Leer el archivo
fs.readFile(rutaArchivo, "utf8", (err, data) => {
    if (err) {
        console.error("Error al leer el archivo:", err.message);
        return;
    }

    // Normalizar texto y contar
    const texto = data.toLowerCase();           // pasar todo a minúsculas
    const buscar = palabra.toLowerCase();

    // Regex global con bordes de palabra para evitar falsos positivos
    const regex = new RegExp(`\\b${buscar}\\b`, "g");

    const coincidencias = texto.match(regex);
    const cantidad = coincidencias ? coincidencias.length : 0;

    console.log(
        `La palabra "${palabra}" aparece ${cantidad} veces en el archivo "${archivoA}".`
    );
});

/* EJERCICIO 5: Copiar archivo */
function copiarArchivo(origen, destino) {
    const rutaOrigen = path.join(__dirname, origen);
    const rutaDestino = path.join(__dirname, destino);

  // Verificar si el archivo de origen existe
if (!fs.existsSync(rutaOrigen)) {
    console.error(`❌ El archivo de origen "${origen}" no existe.`);
    return;
}

  // Copiar contenido
    fs.copyFile(rutaOrigen, rutaDestino, (err) => {
        if (err) {
        console.error("❌ Error al copiar el archivo:", err);
        return;
        }
        console.log(`✅ Archivo copiado de "${origen}" a "${destino}"`);
    });
}
// Ejercicio 5: copiar archivo
// Uso desde línea de comandos: node archivosLogs.js archivoOrigen.txt archivoDestino.txt
const [, , archivoOrigen, archivoDestino] = process.argv;
if (archivoOrigen && archivoDestino) {
    copiarArchivo(archivoOrigen, archivoDestino);
}

/* EJERCICIO 6: Logs de ejecución */
// Ruta del directorio y archivo log
const logDir = path.join(__dirname, "logs");
const logFileA = path.join(logDir, "app.log");

// Crear directorio logs si no existe
if (!fs.existsSync(logDir)) {
    
}

// Función para obtener fecha/hora
function getTimestamp() {
    const now = new Date();
    return now.toISOString().replace("T", " ").split(".")[0];
}

// Función para agregar ejecución al log
function registrarEjecucion() {
    const mensaje = `[${getTimestamp()}] - Ejecución exitosa\n`;
    fs.appendFileSync(logFileA, mensaje, "utf8");
    console.log("✅ Ejecución registrada en app.log");
}

// Función para mostrar últimas 5 ejecuciones
function mostrarUltimasEjecuciones() {
    if (!fs.existsSync(logFileA)) {
        console.log("⚠️ No hay registros en app.log");
        return;
    }

    const contenido = fs.readFileSync(logFileA, "utf8");
    const lineas = contenido.trim().split("\n");
    const ultimas5 = lineas.slice(-5);

    console.log("📄 Últimas 5 ejecuciones:");
    ultimas5.forEach((linea) => console.log(linea));
}

// Ejercicio 6: registrar ejecución
registrarEjecucion();
mostrarUltimasEjecuciones();