const hoy = new Date();

console.log(hoy)

const fecha = new Date()

console.log(fecha.toLocaleString())

console.log(fecha.getDate())
console.log(fecha.getMonth() + 1)
console.log(fecha.getFullYear())

console.log(fecha.getDate() + "/" + (fecha.getMonth() + 1) + "/" + fecha.getFullYear())
console.log(`${String(fecha.getDate()).padStart(2, "0")}/${String(fecha.getMonth() + 1).padStart(2, "0")}/${fecha.getFullYear()}`)

const dia = 8
console.log(dia.toString().padStart(2, "0"))

console.log(`${dia}`.padStart(2, "0"))

console.log(fecha.toLocaleDateString("es"))

const nacimiento = new Date("2000-05-10") // año, mes, día

const actual = new Date()
const edad = actual.getFullYear() - nacimiento.getFullYear()

if (actual.getMonth() < nacimiento.getMonth()){
    edad--;
}
console.log(edad)

const vto = new Date("2026-5-01")

const hoy2 =  new Date()

if (hoy2 > vto){
    console.log("Producto vencido")
} else {
    console.log("Producto vigente")
}

const turno = new Date("2026-08-15")

if (turno > hoy2){
    console.log("Turno está pendiente")
}

const inicio = new Date("2026-12-25")

const diferencia = hoy2 - inicio
console.log(diferencia)

const dias = Math.floor((hoy2 - inicio) / (1000*60*60*24))
console.log("Total de días: " + dias)

const libro = {
    titulo: "JavaScript",
    fechaPrestamo: new Date("2026-06-01")
}
const diasPrestado = Math.floor((new Date() - libro.fechaPrestamo) /(1000*60*60*24))

console.log(diasPrestado)

const h = new Date()
const f = h.toLocaleDateString("es", 
    {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "2-digit"
    }
)
console.log(f)