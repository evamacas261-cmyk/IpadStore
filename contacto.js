import { encryptData } from './cryptoUtils.js';


document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById("contactoform");

    contactForm.addEventListener('submit', async (event) => {

        event.preventDefault();

        const usuario = document.getElementById('usuario').value;
        const email = document.getElementById('email').value;
        const telefono = document.getElementById('telefono').value;
        const mensaje = document.getElementById('mensaje').value;

        const key = 'claveDeEVA123';

        const nombreEncript = await encryptData(usuario, key);
        const emailEncript = await encryptData(email, key);
        const telefonoEncript = await encryptData(telefono, key);
        const mensajeEncript = await encryptData(mensaje, key);


        console.log('Nombre:', usuario)
        console.log('Correo:', email)
        console.log('Numero de Telefono:', telefono)
        console.log('Mensaje:', mensaje)
        console.log('Usuario Encriptado:', nombreEncript)
        console.log('Email Encriptado:', emailEncript)
        console.log('Telefono Encriptado:', telefonoEncript)
        console.log('Mensaje Encriptado:', mensajeEncript)

        const formresult = document.getElementById("formresult");

        formresult.innerHTML = `
    <p><strong>Usuario:</strong> ${usuario}</p>
    <p><strong>Usuario Encriptado:</strong> ${nombreEncript}</p>

    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Email Encriptado:</strong> ${emailEncript}</p>

    <p><strong>Teléfono:</strong> ${telefono}</p>
    <p><strong>Teléfono Encriptado:</strong> ${telefonoEncript}</p>

    <p><strong>Mensaje:</strong> ${mensaje}</p>
    <p><strong>Mensaje Encriptado:</strong> ${mensajeEncript}</p>
`;



    });


});



// const demoForm = document.getElementById('contactoform');

// if (demoForm) {
//     demoForm.addEventListener('submit', async (event) => {
//         event.preventDefault();

//         console.log('Formulario enviado - Procesando datos...');

//         const usuario = document.getElementById('usuario').value;
//         const email = document.getElementById('email').value;
//         const telefono = document.getElementById('telefono').value;
//         const mensaje = document.getElementById('mensaje').value;

//         // Crear contenedor de resultado si no existe
//         let formResult = document.getElementById('formResult');
//         if (!formResult) {
//             formResult = document.createElement('div');
//             formResult.id = 'formResult';
//             demoForm.appendChild(formResult);
//         }

//         // Validación
//         if (!usuario || !email || !mensaje) {
//             formResult.innerHTML = `
//                 <span style="color:red;"> Completa los campos obligatorios</span>
//             `;
//             return;
//         }

//         try {
//             formResult.innerHTML = `
//                 <span> Procesando datos...</span>
//             `;

//             //  Encriptar datos
//             const masterKey = "claveMaestraDelSistema";

//             const usuarioEncriptado = await encryptData(usuario, masterKey);
//             const emailEncriptado = await encryptData(email, masterKey);
//             const telefonoEncriptado = await encryptData(telefono, masterKey);
//             const mensajeEncriptado = await encryptData(mensaje, masterKey);

//             //  Simulación de envío
//             const datosProtegidos = {
//                 usuario: usuarioEncriptado,
//                 email: emailEncriptado,
//                 telefono: telefonoEncriptado,
//                 mensaje: mensajeEncriptado,
//                 timestamp: new Date().toISOString()
//             };

//             console.log('Datos protegidos:', datosProtegidos);

//             // Mostrar resultado
//             formResult.innerHTML = `
//                 <strong>Datos protegidos</strong><br><br>

//                 <strong>Usuario:</strong><br>
//                 ${usuarioEncriptado}<br><br>

//                 <strong>Email:</strong><br>
//                 ${emailEncriptado}<br><br>

//                 <strong>Teléfono:</strong><br>
//                 ${telefonoEncriptado}<br><br>

//                 <strong>Mensaje:</strong><br>
//                 ${mensajeEncriptado}<br><br>

//                 <span style="color:green;">Datos encriptados correctamente</span>
//             `;

//         } catch (error) {
//             console.error(error);
//             formResult.innerHTML = `
//                 <span style="color:red;">Error: ${error.message}</span>
//             `;
//         }
//     });
// }