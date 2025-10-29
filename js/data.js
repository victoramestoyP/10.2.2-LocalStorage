const pData = document.getElementById("data")
const infoLocal = localStorage.getItem("datosIngresados")
document.addEventListener("DOMContentLoaded",()=>{
    pData.innerHTML = infoLocal
})