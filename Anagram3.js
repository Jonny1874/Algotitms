function isAnagramWithSameLogic(str1, str2) {
    if(str1.length !== str2.length) return false;
    
    // Convertir strings a arrays de caracteres
    let arr1 = str1.split('');
    let arr2 = str2.split('');
    
    // Usar tu misma lógica
    for(let i = 0; i < arr1.length; i++){
        let correctIndex = arr2.indexOf(arr1[i])
        if(correctIndex === -1){
            return false;
        }
        arr2.splice(correctIndex, 1)
    }
    return true;
}

console.log(isAnagramWithSameLogic("anagram", "nagaram")); // true ✅

//--------------REfactor--------------------------------------
function isAnagramOptimized(str1, str2) {
    if(str1.length !== str2.length) return false;
    
    // Crear objeto contador
    const charCount = {};
    
    // Contar caracteres de str1 (incrementar)
    for(let char of str1) {
        charCount[char] = (charCount[char] || 0) + 1;
    }
    
    // Verificar caracteres de str2 (decrementar)
    for(let char of str2) {
        if(!charCount[char]) return false; // Carácter no existe o ya se usó
        charCount[char]--;
    }
    
    return true;
}