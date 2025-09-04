// Handle foreground color input
const fgColorInput = document.getElementById('fg_color');
const fgHexInput = document.getElementById('fg_hex');
const fgError = document.getElementById('fg_error');

fgColorInput.addEventListener('input', (event) => {
    const color = event.target.value;
    fgHexInput.value = color.toUpperCase();
    calculateContrast();
});

fgHexInput.addEventListener('change', (event) => {
    let hex = event.target.value;
    if (!hex.startsWith('#')) {
        hex = '#' + hex;
    }
    if (/^#([0-9A-F]{6}|[0-9A-F]{3})$/i.test(hex)) {
        fgColorInput.value = hex;
        fgError.classList.contains("hidden") ? "" : fgError.classList.add('hidden');
        calculateContrast();
    } else {
        console.log("Invalid hex code");
        fgError.classList.remove('hidden');
        fgError.innerText = "Invalid hex code. Please enter a valid hex code.";
    }
});

// Handle background color input
const bgColorInput = document.getElementById('bg_color');
const bgHexInput = document.getElementById('bg_hex');
const bgError = document.getElementById('bg_error');

bgColorInput.addEventListener('input', (event) => {
    const color = event.target.value;
    bgHexInput.value = color.toUpperCase();
    calculateContrast();
});

bgHexInput.addEventListener('change', (event) => {
    let hex = event.target.value;
    if (!hex.startsWith('#')) {
        hex = '#' + hex;
    }
    if (/^#([0-9A-F]{6}|[0-9A-F]{3})$/i.test(hex)) {
        bgColorInput.value = hex;
        bgError.classList.add('hidden');
        calculateContrast();
    } else {
        console.log("Invalid hex code");
        bgError.classList.remove('hidden');
        bgError.innerText = "Invalid hex code. Please enter a valid hex code.";
    }
});

// Calculate contrast ratio
function calculateContrast(){
    console.log("Calculating contrast...");
    const fgColor = hexToRgb(fgColorInput.value);
    const bgColor = hexToRgb(bgColorInput.value);

    const fgLuminance = getLuminance(fgColor.r, fgColor.g, fgColor.b);
    const bgLuminance = getLuminance(bgColor.r, bgColor.g, bgColor.b);
    console.log(fgLuminance, bgLuminance);
    const lighter = Math.max(fgLuminance, bgLuminance);
    const darker = Math.min(fgLuminance, bgLuminance);
    const contrast = (lighter + 0.05) / (darker + 0.05);
    console.log("Contrast ratio: ", contrast);
    document.getElementById('contrast_ratio').innerText = "Contrast ratio: " + contrast.toFixed(2) + ":1";   
    
}

function hexToRgb(hex) {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16);
        g = parseInt(hex[2] + hex[2], 16);
        b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
        r = parseInt(hex[1] + hex[2], 16);
        g = parseInt(hex[3] + hex[4], 16);
        b = parseInt(hex[5] + hex[6], 16);
    }
    return { r, g, b };
}

function getLuminance(r, g, b) {
    const a = [r, g, b].map((v) => {
        v /= 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}