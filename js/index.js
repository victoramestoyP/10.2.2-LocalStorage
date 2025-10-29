const textInput = document.getElementById("inputText")
const saveBtn = document.getElementById("buttonText")

saveBtn.addEventListener("click",()=>{
    const informacionInput = textInput.value.trim()
    localStorage.setItem("datosIngresados",informacionInput)
})