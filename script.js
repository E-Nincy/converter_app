// Temperature Conversions
function fToC(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

function cToF(celsius) {
  return (celsius * 9 / 5) + 32;
}

// Length Conversions
function cmToIn(cm) {
  return cm / 2.54;
}

function inToCm(inches) {
  return inches * 2.54;
}

// DOM Elements
const convertTempBtn = document.getElementById('convertTempBtn');
const convertLengthBtn = document.getElementById('convertLengthBtn');

// Temperature Button Event
convertTempBtn.addEventListener('click', () => {
  const input = parseFloat(document.getElementById('tempInput').value);
  const type = document.getElementById('tempType').value;
  const result = document.getElementById('tempResult');

  if (isNaN(input)) {
    result.textContent = '⚠️ Please enter a number';
    return;
  }

  let output;
  if (type === 'fToC') output = fToC(input).toFixed(2) + ' °C';
  else output = cToF(input).toFixed(2) + ' °F';

  result.textContent = `Result: ${output}`;
});

// Length Button Event
convertLengthBtn.addEventListener('click', () => {
  const input = parseFloat(document.getElementById('lengthInput').value);
  const type = document.getElementById('lengthType').value;
  const result = document.getElementById('lengthResult');

  if (isNaN(input)) {
    result.textContent = '⚠️ Please enter a number';
    return;
  }

  let output;
  if (type === 'cmToIn') output = cmToIn(input).toFixed(2) + ' in';
  else output = inToCm(input).toFixed(2) + ' cm';

  result.textContent = `Result: ${output}`;
});

