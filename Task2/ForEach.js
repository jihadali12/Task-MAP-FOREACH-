function doubleValues(arr){
    const result = [];          
    arr.forEach(num => {
        result.push(num * 2);
    });
    return result;     
}

// Test Cases
const double = [1,2,3];
const double1 = [5,1,2,3,10];

console.log(doubleValues(double));   
console.log(doubleValues(double1));  
console.log("-----------------------------------------");
//Task2

function evens(arr){
    const result =[];
    arr.forEach((num)=>
    {
        if (num % 2 == 0){
            result.push(num);
        }
    })
    return result;
}
const onlyeven = [1,2,3,4,5,6];
console.log(evens(onlyeven));
console.log("-----------------------------------------");
//Task3
const names =["john", "JACOB", "jinGleHeimer", "schmidt"];
function capitalizeNames(arr){
    const result =[];
    arr.forEach((name)=>{
        result.push(name.charAt(0) + name.charAt(name.length -1));
    })
    return result;
}       
console.log(capitalizeNames(names));
console.log("-----------------------------------------");
//Task4
function addKeyAndValue(arr, key, value) {
    for (let i = 0; i < arr.length; i++) {
        arr[i][key] = value;
    }
    return arr; 
}

console.log(addKeyAndValue(
    [{name: 'Elie'}, {name: 'Tim'}, {name: 'Matt'}, {name: 'Colt'}], 
    'title', 
    'instructor'
));
console.log("-----------------------------------------");
//Task5

function vowelCount(str) {
    const result = {};
    const vowels = "aeiou";
    str = str.toLowerCase(); 

    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (vowels.includes(char)) {
            if (result[char]) {
                result[char] = result[char] + 1; 
            } else {
                result[char] = 1; 
            }
        }
    }

    return result;
}

// Test
console.log(vowelCount('Elie')); // { e: 2, i: 1 }
console.log(vowelCount('Tim'));  // { i: 1 }
