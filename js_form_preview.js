edad=document.getElementById("edad")
email=document.getElementById("email")
ciclo=document.getElementById("ciclo")
condiciones=document.getElementById("acepto")
botonEnvi=document.getElementById("btnEnviar")
botonRecar=document.getElementById("btnReload")
resumen=document.getElementById("log")
nombre=document.getElementById("nombre")

const valorEdad = Number(edad.value);

edad.addEventListener("input", function(){
    const valorEdad = Number(edad.value);
    if(isNaN(valorEdad)||valorEdad<18||valorEdad>60) edad.classList.add("campo-error");
    else edad.classList.add("campo-ok");
})

email.addEventListener("input", function(){
    const valorEmail= email.value
    if(valorEmail.length<6||!valorEmail.includes("@")||valorEmail.toLowerCase().includes("yahoo")) email.classList.add("msg-error");
    else email.classList.add("msg-ok");
})



botonEnvi.addEventListener("click", function () {
    

    mensaje=""
    
    const valorEdad = Number(edad.value);
    const valorEmail= email.value
    const valorCiclo=ciclo.value
    const valorNom = nombre.value;

    if(isNaN(valorEdad)) mensaje+="La edad debe ser un numero\n"
    else if(valorEdad<18||valorEdad>60) mensaje+="La edad debe estar entre 18 y 60 años\n"

    if(valorEmail.length<6) mensaje+="El email debe tener al menos 6 caracteres\n"
    else if(!valorEmail.includes("@")) mensaje+="El email debe contener el caracter @\n"
    if(valorEmail.toLowerCase().includes("yahoo")) mensaje+="No se aceptan emails tipo yahoo"

    if(valorCiclo=="") mensaje+="Debe seleccionar un ciclo\n"

    if(!condiciones.checked) mensaje+="Debe aceptar las condiciones\n"

    if(mensaje.trim()!== "") alert(mensaje)
    else{
            resumen.textContent="Nombre: "+valorNom+
                "\nedad: "+valorEdad+
                "\nemail: "+valorEmail+
                "\nciclo: "+valorCiclo
            
    }
})

botonRecar.addEventListener("click", function () {
    location.reload()
})
