//console.log("HOLA MUNDO");

let familiares = [
    { nombre: "María", apellido: "González", edad: 45 },
    { nombre: "Juan", apellido: "González", edad: 17 },
    { nombre: "Ana", apellido: "González", edad: 32 },
    { nombre: "Pedro", apellido: "González", edad: 12 },
    { nombre: "Lucía", apellido: "González", edad: 68 },
    { nombre: "Cecilia", apellido: "Luna", edad: 18 },
    { nombre: "Tomas", apellido: "Luna", edad: 28 },
    { nombre: "Ester", apellido: "Villafañe", edad: 10 },
];

//METODOS js

familiares.forEach(
    function (familiar) {
        const familiarEdad = familiar.nombre + " " + (familiar.edad + 1);
        //console.log("EDADES AÑO 2027", familiarEdad)
    })

const mayoresDeEdad = familiares.filter(
    function(familiar){
        return familiar.edad >= 18
    }
)

const menoresDeEdad = familiares.filter(
    function(menor){
        return menor.edad < 18
    }
)

const familiaresLuna = familiares.filter(
    function(luna){
        return luna.apellido === "Luna"
    }
)

//console.log(mayoresDeEdad)
//console.log(menoresDeEdad)
//console.log(familiaresLuna)

familiares = familiares.map(
    function(familiar) {
    familiar.club = "boca"
    return familiar;
});

//console.log(familiares)

//---------------------------------------


//DOM JAVASCRIPT

console.log(document.title);

const emailUsuario = document.getElementById("email")
const contraseñaUsuario = document.getElementById("password")

const usuarioLogueado = () => {
    const usuario = {
        email: emailUsuario.value,
        password: contraseñaUsuario.value
    }
    console.log(usuario)
}

