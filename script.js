const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


const generateBtn = document.getElementById("generate-button")

const generate = (e) => {
        inputs.inputOne.textContent = ""
        inputs.inputTwo.textContent = ""
    for (let i = 0; i < 15; i++) {
        const random = Math.floor(Math.random() * characters.length)
        const random2 = Math.floor(Math.random() * characters.length)
        inputs.inputOne.textContent += characters[random]
        inputs.inputTwo.textContent += characters[random2]
    }
}

const inputs = {
    inputOne: document.getElementById("input1"),
    inputTwo: document.getElementById("input2")
}

generateBtn.addEventListener("click", generate)

