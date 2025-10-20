//---------------Frequency Counter------------------------------------------ 
function charCount(str) {
// Objeto para almacenar el resultado
  var result = {};
// Iterar sobre cada carácter de la cadena
  for (var i = 0; i < str.length; i++) {
    var char = str[i]
// Si el carácter ya existe en el objeto, incrementar su contador
    if (result[char] > 0) {
      result[char]++;
// Si es la primera vez que aparece el carácter, inicializar su contador en 1
    } else {
      result[char] = 1;
    }
  }
  return result;
}
// Ejemplo de uso
console.log(charCount("hello")) // { h: 1, e: 1, l: 2, o: 1 }

//-------------------------Refactor-------------------------------------------
// Versión mejorada que convierte a minúsculas y filtra caracteres no alfabéticos
function charCountImproved(str) {
  var result = {};
  
  for (var char of str.toLowerCase()) {
    if (/[a-z0-9]/.test(char)) {
      result[char] = ++result[char] || 1;
    }
  }
  
  return result;
}

//---------------Ejemplos---------------------------------------------
"Write a function that counts the frequency of each character in a string."
// Expected response
function characterFrequency(str) {
  const frequency = {};
  
  for (let char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
  }
  
  return frequency;
} 