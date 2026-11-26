const display = document.getElementById('display');

// स्क्रीन पर वैल्यू जोड़ने के लिए
function appendValue(input) {
  if (display.value === '0' && input !== '.') {
    display.value = input;
  } else {
    display.value += input;
  }
}

// स्क्रीन क्लियर करने के लिए (C)
function clearDisplay() {
  display.value = '';
}

// एक अक्षर हटाने के लिए (DEL)
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// रिज़ल्ट कैलकुलेट करने के लिए (=)
function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = 'Error';
  }
}