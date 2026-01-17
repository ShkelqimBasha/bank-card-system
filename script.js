// Funksioni për të hequr të gjitha karakteret që nuk janë shifra
function cleanNumber(cardNumber) {
    return cardNumber.replace(/\D/g, '');
}

// Funksioni për të kontrolluar vlefshmërinë duke përdorur algoritmin Luhn
function checkLuhn(cardNumber) {
    const len = cardNumber.length;
    let sum = 0;
    let isSecond = false;

    // Fillojmë nga e djathta në të majtë
    for (let i = len - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i]);

        // Nëqoftëse shifra është në pozicion çift (duke filluar nga 0 nga e djathta)
        if (isSecond) {
            digit *= 2;

            // Nëqoftëse rezultati është më i madh se 9, zbrit 9
            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
        isSecond = !isSecond;
    }

    // Numri është i vlefshëm nëqoftëse shuma pjestohet me 10
    return (sum % 10 === 0);
}

// Funksioni për të identifikuar llojin e kartës bazuar në numrin
function identifyCardType(cardNumber) {
    // Visa (fillon me 4)
    if (cardNumber.startsWith('4')) {
        if (cardNumber.length === 13 || cardNumber.length === 16) {
            return "Visa";
        }
    }
    // MasterCard (fillon me 51-55)
    else if (cardNumber.startsWith('5')) {
        const twoDigits = parseInt(cardNumber.substring(0, 2));
        if (twoDigits >= 51 && twoDigits <= 55 && cardNumber.length === 16) {
            return "MasterCard";
        }
    }
    // American Express (fillon me 34 ose 37)
    else if (cardNumber.startsWith('3')) {
        const twoDigits = parseInt(cardNumber.substring(0, 2));
        if ((twoDigits === 34 || twoDigits === 37) && cardNumber.length === 15) {
            return "American Express";
        }
    }
    // Discover (fillon me 6011, 65, ose 644-649)
    else if (cardNumber.startsWith('6')) {
        if (cardNumber.length === 16) {
            const fourDigits = parseInt(cardNumber.substring(0, 4));
            const twoDigits = parseInt(cardNumber.substring(0, 2));
            const threeDigits = parseInt(cardNumber.substring(0, 3));

            if (fourDigits === 6011 || 
                twoDigits === 65 || 
                (threeDigits >= 644 && threeDigits <= 649)) {
                return "Discover";
            }
        }
    }

    return "I panjohur";
}

// DOM Elements
const cardNumberInput = document.getElementById('cardNumber');
const verifyBtn = document.getElementById('verifyBtn');
const resultSection = document.getElementById('resultSection');
const resultTitle = document.getElementById('resultTitle');
const resultMessage = document.getElementById('resultMessage');
const cardTypeSpan = document.getElementById('cardType');
const cleanNumberSpan = document.getElementById('cleanNumber');
const luhnStatusSpan = document.getElementById('luhnStatus');
const statusIcon = document.getElementById('statusIcon');
const cardIcon = document.getElementById('cardIcon');

// Event Listener për butonin
verifyBtn.addEventListener('click', () => {
    const rawInput = cardNumberInput.value;
    const cleanNum = cleanNumber(rawInput);

    if (!cleanNum) {
        alert("Ju lutem shkruani një numër të vlefshëm!");
        return;
    }

    // Update UI
    resultSection.classList.remove('hidden');
    cleanNumberSpan.textContent = cleanNum;

    // Identifiko llojin
    const type = identifyCardType(cleanNum);
    cardTypeSpan.textContent = type;

    // Kontrollo Luhn
    const isValid = checkLuhn(cleanNum);

    if (isValid) {
        resultSection.classList.remove('invalid');
        resultSection.classList.add('valid');
        statusIcon.textContent = '✅';
        resultTitle.textContent = 'Kartë e Vlefshme';
        resultMessage.textContent = 'Numri i kartës është i vlefshëm sipas algoritmit Luhn.';
        luhnStatusSpan.textContent = 'Valid';
    } else {
        resultSection.classList.remove('valid');
        resultSection.classList.add('invalid');
        statusIcon.textContent = '❌';
        resultTitle.textContent = 'Kartë e Pavlefshme';
        resultMessage.textContent = 'Kujdes: Ky numër nuk kalon kontrollin e algoritmit Luhn.';
        luhnStatusSpan.textContent = 'Invalid';
    }
});

// Event listener për tastin Enter
cardNumberInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        verifyBtn.click();
    }
});

// Live input formatting (optional aesthetic touch)
cardNumberInput.addEventListener('input', (e) => {
    // Basic visual feedback or auto-spacing could go here if requested
    // For now, we keep it simple as per C++ logic
});
