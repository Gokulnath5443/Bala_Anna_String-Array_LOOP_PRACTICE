// 1.Count Characters:
// Write a loop to count how many characters are in the string "hello world" without using .length.
// ans:

// count=0;
// for(let char of "hello world"){
//     count+=1
// }
// console.log(count)

// 2.Reverse a String:
// Use a loop to reverse the string "javascript" and store the result in a new string.
// ans:
// one way:

// let str="javascript"
// newstr=""
// newstr+= str.split('').reverse().join('')
// console.log(newstr)

// another way:

// let str ="javascript";
// newstr="";
// for (i=str.length-1;i>=0;i-- ){
//         newstr+=str[i];    
// }
//    console.log(newstr);



// 3.Count Vowels:
// Count how many vowels (a, e, i, o, u) appear in the string "programming is fun".
// ans:

// let str="programming is fun"
// let n=[]
// for (let char of str)
// {
//    if (char=="a"||char=="A"||char=="e"||char=="E"||char=="i"||char=="I"||char=="o"||char=="O"||char=="u"||char=="U"){
//        n.push(" ")
//    }
// }
// console.log(n.length)

// 4.Uppercase Each Character:
// Loop through the string "loop" and create a new string with all letters in uppercase (without using .toUpperCase() directly on the whole string).
// ans:

// let str="programming is fun"
// console.log(str.toUpperCase())

// 5.Find the First Repeated Character:
// Write a loop that returns the first repeated character in "abacddbec".






// 📦 ARRAY LOOP PRACTICE
// 1.Sum of Elements:
// Use a loop to calculate the sum of all numbers in the array [1, 2, 3, 4, 5].
// ans:

// let arr= [1, 2, 3, 4, 5]
// let add=0
// for (i=0;i<arr.length;i++){
//    add+=arr[i]
// }
// console.log(add)

// 2.Find the Maximum Value:
// Loop through [10, 3, 7, 20, 15] and find the largest number.

// let num=[11,13,5,3,88,44]
// let largest=num[0]
// for (i=1;i<num.length;i++){
//     if (num[i]>largest){
//         largest=num[i]
//     }
// }
// console.log(largest)

// 3.Double Each Number:
// Create a new array where each element in [2, 4, 6, 8] is doubled.

// let number =[2,4,6,8]
// let doubled=[]

// for (i=0;i<number.length;i++){
//         newNum=number[i]*2
//         doubled.push(newNum)
// }
// console.log(doubled)


// 4.Count Even Numbers:
// Count how many even numbers are in [1, 2, 3, 4, 5, 6].

// let number =[1, 2, 3, 4, 5, 6]
// let doubled=[]

// for (i=0;i<number.length;i++){
//        if (number[i]%2==0){
//            let newNum=number[i]
//            doubled.push(newNum)
//        }
// }
// console.log(doubled)


// 5.Concatenate Array Elements into a String:Loop through ["I", "love", "JS"] and combine them into one string: "I love JS".
// ans:

// let str =["I","Love","You"]
// let newstr=""
// for (i=0;i<str.length;i++){
//     newstr+=str[i]+" "
// }
// console.log(newstr)

// 6.Reverse Words:
// Given "hello world", use loops to reverse each word individually → "olleh dlrow".
// ans:

// let str ="hello world"
// let newstr=""

// for (i=str.length-1;i>=0;i--){
//     newstr+=str[i]
// }
// console.log(newstr)

// 7.Find Longest Word:
// Loop through ["apple", "banana", "kiwi", "watermelon"] and find the longest word.
// ans:

// let str =["apple", "banana", "kiwi", "watermelon"]
// let longest=[]
// for (i=0;i<str.length;i++){
//     if(str[i].length>longest.length){
//         longest=str[i]
//     }
// }

// console.log(longest)
