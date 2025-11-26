//Task1

const numbers =[2,5,100];
const doubleNumbers = numbers.map((num) => {
    return num *2;
})

console.log(doubleNumbers);

console.log("-----------------------------------------");

//Task2

const numbers1 =[2,5,100];
const stringnumbers =numbers1.map((num1) => {
    return num1.toString();
})
console.log(stringnumbers);
console.log("-----------------------------------------");

//Task3

const names =["john", "JACOB", "jinGleHeimer", "schmidt"];
const capnames =names.map((cap)=>{
    return cap.toUpperCase();
})
console.log(capnames);
console.log("-----------------------------------------");

//Task4

const people =[
    {name: "Angelina Jolie", age: 80},
    {name: "Eric Jones", age: 2},
    {name: "Paris Hilton", age: 5},
    {name: "Kayne West", age: 16},
    {name: "Bob Ziroll", age: 100}
];
const makestrings = people.map((person)=>{
    return person.name;
})
console.log(makestrings);
console.log("-----------------------------------------");
//Task5
const people1 =[
    {name: "Angelina Jolie", age: 80},
    {name: "Eric Jones", age: 2},
    {name: "Paris Hilton", age: 5},
    {name: "Kayne West", age: 16},
    {name: "Bob Ziroll", age: 100}
];  
const makeeligibility = people1.map((person1)=>{
    if (person1.age>=18){
        return `${person1.name} can go to The Matrix`;
    }
    else{
        return `${person1.name} is under age !!`;
    }
    })
    console.log(makeeligibility);
    console.log("-----------------------------------------");
//Task6
const people2 =[
    {name: "Angelina Jolie", age: 80},
    {name: "Eric Jones", age: 2},
    {name: "Paris Hilton", age: 5},
    {name: "Kayne West", age: 16},
    {name: "Bob Ziroll", age: 100}
];
const makehtml = people2.map((person2)=>{
    return `<h1>${person2.name}</h1><h2>${person2.age}</h2>`;
})
console.log(makehtml);
console.log("-----------------------------------------");
//Task7
const num2 =[1,2,3];
const num3 =[1,-2,-3];
const squareandfind = num2.map((n)=>{
    return n*2;
})
console.log(squareandfind);
const squareandfind2 = num3.map((n)=>{
    return n*2;
})
console.log(squareandfind2);
console.log("-----------------------------------------");
//Task8
const num4 =[1,2,3];
const num5 =[1,-2,-3];
const valTimesIndex =num4.map((index)=>{
    return index * num4.indexOf(index);
})
console.log(valTimesIndex);
const valTimesIndex2 =num5.map((index)=>{
    return index * num5.indexOf(index);
})
console.log(valTimesIndex2);
console.log("-----------------------------------------");
//Task9
const names1 =[
   
    {name: 'Elie'},
    {name: 'Tim'},
    {name: 'Matt'},
    {name: 'Colt'},
    
  
];
const extracnames = names1.map((n1)=>{
    return n1.name;
})
console.log(extracnames);
console.log("-----------------------------------------");
//Task10
const names2 =[

    {first: 'Elie', last:"Schoppik"},
  {first: 'Tim', last:"Garcia"},
  {first: 'Matt', last:"Lane"},
  {first: 'Colt', last:"Steele"}
];
const fullnames = names2.map((n2)=>{
    return `${n2.first} ${n2.last}`;
})
console.log(fullnames);
