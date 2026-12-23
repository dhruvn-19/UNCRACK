const passwordBox = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const numbersCheck = document.getElementById("numbers");
const symbolsCheck = document.getElementById("symbols");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");
const quickButtons = document.querySelectorAll(".quick");

function updateLength() {
    lengthValue.textContent = lengthSlider.value;
}
lengthSlider.addEventListener("input", updateLength);

quickButtons.forEach(function(button){
    button.addEventListener("click", function(){
        lengthSlider.value = button.dataset.length;
        updateLength();
    });
});

const letterChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbersChars = "0123456789";
const symbolsChars = "@#$%^&*()-_=+[]{};:,.<>?";
function buildPool() {
    let pool = letterChars;
    if(numbersCheck.checked){
        pool = pool + numbersChars;
    }
    if(symbolsCheck.checked){
        pool = pool + symbolsChars;
    }
    return pool;
}

function generatePassword() {
    const pool = buildPool()
    const length = Number(lengthSlider.value);

    const randomNumbers = new Uint32Array(length)
    crypto.getRandomValues(randomNumbers)

    let password = "";
    for (let i = 0; i < length; i++){
        const position = randomNumbers[i] % pool.length;
        password = password + pool[position];
    }
    passwordBox.value = password;
    playsound(700)
}
generateBtn.addEventListener("click", generatePassword)

function copyPassword() {
    if (passwordBox.value === ""){
        return
    }
    navigator.clipboard.writeText(passwordBox.value).then(function (){
        copyBtn.textContent = "Copied!";
        playsound(1400)
        setTimeout(function (){
            copyBtn.textContent = "Copy";
        }, 1500);
    });
}

copyBtn.addEventListener('click', copyPassword);
passwordBox.addEventListener('click', copyPassword);

/* Level Strength */

const checkInput = document.getElementById("check-input")
const strengthMeter = document.getElementById("strength-meter");
const strengthText = document.getElementById("strength-text");

const levelNames = ["-", "Noob", "Low", "Medium", "Hard", "Strong", "Extreme-Uncrack"]
const commonPasswords = ["password", "password123", "password123!", "123456", "12345678", "qwerty", "qwerty123", "admin123", "iloveyou"]

function checkStrength() {
    const text = checkInput.value;

    if (text === ""){
        strengthMeter.value = 0;
        strengthText.textContent = "-"
        return;
    }
    let points = 0;
    if(text.length >= 8) points++;
    if(text.length >= 12)points++;
    if(text.length >= 16)points++;
    if(/[a-z]/.test(text))points++;
    if(/[A-Z]/.test(text))points++;
    if(/[0-9]/.test(text))points++;
    if(/[^a-zA-Z0-9]/.test(text))points++;
    
    let level = Math.max(1, Math.min(points, 6));
    if (text.length < 8 && level > 2){
        level = 2;
    }
    if (commonPasswords.includes(text.toLowerCase())){
        level = 1;
    }
    strengthMeter.value = level;
    strengthText.textContent = levelNames[level];
}
checkInput.addEventListener("input", checkStrength);

/*sd*/

let audionContext;
function playsound(pitch){
    if(!audionContext){
        audionContext = new AudioContext();
    }
    const oscillator = audionContext.createOscillator();
    const volume = audionContext.createGain();

    oscillator.frequency.value = pitch;
    volume.gain.value = 0.1;

    oscillator.connect(volume);
    volume.connect(audionContext.destination);

    oscillator.start();
    oscillator.stop(audionContext.currentTime + 0.1);
}