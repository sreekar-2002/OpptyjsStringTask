//1. Length of a string


let text1 = "JavaScript Learning";
console.log("Length:", text1.length);

console.log("\n");


//2.String concatenation

let firstName = "Sreekar";
let lastName = "Reddy";

let fullName = firstName + " " + lastName;
console.log(fullName);

let message = `Welcome ${fullName}`;
console.log(message);

console.log("\n");


//3. Escape Characters


let text2 = "Trainer said \"JavaScript is easy\"";
let text3 = 'It\'s a Escape Character Example';

console.log(text2);
console.log(text3);

console.log("\n");


//4. Breaking Long Strings


let longText = "JavaScript is a" +  "programming language ";
console.log(longText);

console.log("\n");


// 5. Substring of a String

let text4 = "I am learning JavaScript";

console.log(text4.substring(5, 13));
console.log(text4.slice(5, 13));

console.log("\n");


//6. Uppercase and Lowercase

let text5 = "Upper Case";
let text6 = "LowEr cAse";

console.log(text5.toUpperCase());
console.log(text6.toLowerCase());

console.log("\n");


//7. String Search

let text7 = "I am learning JavaScript language, it is a versatile language";

console.log(text7.indexOf("versatile"));
console.log(text7.includes("language")); 
console.log("\n");           



// 8. String Replacement

let text8 = "I am learning .net and Salesforce";

let newText = text8.replace("Salesforce", "JavaScript");
console.log(newText);
console.log("\n");




// 9. Trimming whitespace

let text9 = "        Hello Sreekar Reddy!      Welcome  to Oppty Tech.   ";
console.log(text9.trim());
console.log("\n");


// 10. Accessing Characters

let text10 = "Sreekar Reddy";
console.log(text10.charAt(0));
console.log(text10[8]);
console.log("\n");



// 11. String Comparison

let str1 = "Sreekar";
let str2 = "sreekar";

console.log(str1 == str2);
console.log(str1.toUpperCase === str2.toUpperCase);
console.log(str1 === str2);
console.log(str1.toLowerCase() === str2.toLowerCase());

console.log("\n");


//12 String as Objects

str = new String("Hello Sreekar!");
console.log(str);
console.log(typeof str);
console.log("\n");



console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log("conactenation: " + str.concat(" Welcome to Oppty Tech!"));
console.log(typeof str);
console.log(str instanceof String);
console.log(str[0]);
console.log(str.charAt(6));


console.log("\n")




// 13. slicing a string

let text13 = "Welcome to JavaScript Training";
console.log(text1.slice(0,4)); 
console.log(text1.slice(-6));

console.log("\n");


//14. substring 

let text14 = "JavaScript is a Programming language";
console.log(text14.substring(0,10));
console.log(text14.substring(11, 22));    
console.log(text14.substring(-3, 4)); // Negative values are treated as 0
console.log(text14.substring(5, 2)); // If start index is greater than end index, they will swap

console.log("\n");




//15. substr()

let text15 = "Developer";
console.log(text15.substr(-3,4));  // developer = 9
                                   // 9 - 3 = 6, starts from 6 th index and takes 4 characters
console.log("\n");



// 16.replace()

let text16 = "I am learning JavaScript!";
let newText16 = text16.replace("JavaScript", "Python");
console.log(newText16);

console.log("\n");



// 17. replaceAll()

let text17 = "I am learning JavaScript!";
console.log(text17);
let newText17 = text17.replaceAll("a", "o");
console.log(newText17);
console.log("\n");


// 18. toUpperCase()
let text18 = "hello world";
console.log(text18.toUpperCase());

console.log("\n");  



// 19. toLowerCase()
let text19 = "HELLO WORLD";
console.log(text19.toLowerCase());

console.log("\n");




// 20. concat()

let text201 = "Hello";
let text202 = "World";
let result20 = text201.concat(" ", text202);
console.log(result20);

console.log("\n");




// 21. trim()

let text21 = "   Hello Sreekar! Welcome to Oppty Tech.   ";
console.log(text21.trim());

console.log("\n");





// 22.trimStart()

let text22 = "    Sreekar Reddy!";
console.log(text22.trimStart());

console.log("\n");




// 23. trimEnd()

let text23 = "i am doing Tsk .    ";
console.log(text23.trimEnd());

console.log("\n");




// 24. padStart()

let num = "8";
let Num = num.padStart(5, "0");
console.log(Num);

console.log("\n");


// 25. padEnd()

let num1 = "8";
let Num1 = num1.padEnd(5, "0");
console.log(Num1);

console.log("\n");





// 26. charAt()

let text26 = "Sreekar Reddy";
console.log(text26.charAt(0));
console.log(text26.charAt(7));
console.log(text26.charAt(12));

console.log("\n");



//27. split()

let text27 = "I am learning JavaScript";
let words = text27.split(" ");
console.log(words);

console.log("\n");




// 28. charCodeAt()

let text28 = "Hello";
console.log(text28.charCodeAt(0));
console.log(text28.charCodeAt(1));
console.log(text28.charCodeAt(2));  
console.log(text28.charCodeAt(3));
console.log(text28.charCodeAt(4));

