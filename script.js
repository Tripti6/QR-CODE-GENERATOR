const docBody = document.querySelector(".glass-container");
const inputField = document.querySelector("#qr-payload");
const generateBtn = document.querySelector("#trigger-btn");
const qrDisplay = document.querySelector("#final-qr");

let lastInput = "";

const initiateQRProcess = () => {
    const rawData = inputField.value.trim();

    if (!rawData) {
        alert("Please enter some text first!");
        return;
    }
    
    if (lastInput === rawData) return;

    lastInput = rawData;
    generateBtn.innerText = "Loading...";
    
    
    const sourceURL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(rawData)}`;
    
    qrDisplay.src = sourceURL;

    qrDisplay.onload = () => {
        docBody.classList.add("active");
        generateBtn.innerText = "Generate Now";
    };

    qrDisplay.onerror = () => {
        alert("Internet issue ya API error. Phir se try karein.");
        generateBtn.innerText = "Generate Now";
    };
};

generateBtn.addEventListener("click", initiateQRProcess);

inputField.addEventListener("input", () => {
    if (!inputField.value.trim()) {
        docBody.classList.remove("active");
        lastInput = "";
    }
});