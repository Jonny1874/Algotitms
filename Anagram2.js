function sameWords(arr1, arr2){
    if(arr1.length !== arr2.length){
        return false;
    }

    for(let i = 0; i < arr1.length; i++){
        // Buscamos la versión en MAYÚSCULAS de cada palabra
        let correctIndex = arr2.indexOf(arr1[i].toUpperCase())
        if(correctIndex === -1){
            return false;
        }
        arr2.splice(correctIndex, 1)
    }
    return true
}

let palabras1 = ["hola", "mundo", "javascript"];
let palabras2 = ["HOLA", "MUNDO", "JAVASCRIPT"];

console.log(sameWords(palabras1, palabras2)); // true