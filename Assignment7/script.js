// Chapter 01
//Q1:
alert("Welcome to javascript")
// Q2:
let name = prompt("Enter your name : ")
alert(name)
// Q3:
let color = prompt("Enter your favourite : ")
alert(color)


// Chapter 02
// Q1:
let firstname = "Muhammad"
let lastname = "Ali"
let fullname = firstname + "  " + lastname
alert(`Your fullname is : ${fullname}`)
// Q2:
let city = "karachi"
alert("You  live in : " + city)
// Q3:
let hobby = "cricket"
alert("Your hobby is : " + hobby)


// Chapter 03
// Q1:
let num1 = 4
let num2 = 3
let sum = num1 + num2
alert("The sum of " + num1 + " and " +  num2 + " is " + sum)
// Q2:
let marks = 80
if (marks >= 50){
    alert("You are pass!")
}
else{
    alert("you are fail!")
}
// Q3:
let age = 18
if (age > 18){
    alert("you are selected")
}


//Chapter 04
// Q1:
let  my2var = 3
let $yuo = "name"
let _name = "age"
alert("Legal variables : " + my2var + " " + $yuo + " " + _name)
// Q2:
// let 6hair = "age"
// let &bom = 5
// alert(6hair)
// Q3:
let arr = ['ahmed','5','zara','9']
alert(` The list of array are : ${arr}`)


//Chapter 05
// Q1:
let num01 = 10
let num02 = 5
let sums = num01 + num02
let difference = num01 - num02
alert("The sum is: " + sums)
alert("The difference is: " + difference)
// Q2:
let number1 = 32
let number2 = 19
alert("The product of " + number1 + " and " + number2 + " is " + number1 * number2)
alert("The quotient of " + number1 + " and " + number2 + " is :" + number1 / number2 )
alert("The remainder of " + number1 + " and " + number2 + " is " + number1 % number2)
// Q3:
let Number = 4
let increment = Number++
alert("The post-increment of number is : " + increment)

//Chapter 06
// Q1:
let Number1 = 10;
Number1++
alert("After increment (num++): " + Number1)
Number1--
alert("After decrement (num--): " + Number1)
// Q2:
let  Number2 = 10;
Number2 += 5
alert("After using += , value is: " + Number2)
Number2 -= 3
alert("After using -= , value is: " + Number2)
// Q3:
let  Number3 = 10;
Number3 *= 5
alert("After using *= , value is: " + Number3)
Number3 /= 3
alert("After using /= , value is: " + Number3)


//Chapter 07
// Q1:
let a = 4
let b = 6
let c = 8
let result = (a + b)*c
alert("The result is : " + result)
// Q2:
let final = (a - b) * (a +  c)
alert("The final result is : " + final)


//Chapter 08
// Q1:
let fn = "Muhammad"
let ln = "Ali"
let ful = fn + " " + ln
alert(`Your fullname is: ${ful}`)
// Q2:
let place = "Karachi"
alert("Asalam o aliakum developers")
alert("You live in: " + place)
// Q3:
let s1 = "Welcome"
let s2 = "to the world of"
let s3 = "JavaScript"
let finalMsg = s1 + " " + s2 + " " + s3
alert(finalMsg)

// Chapter 09
// Q1:
let color1 = prompt("Enter your favorite color")
alert("Your favorite color is " + color1)
// Q2:
let age1 = prompt("Enter your age")
alert("Your age is " + age1)
// Q3:
let fruit1 = prompt("Enter your favorite fruit")
alert("Your favorite fruit is " + fruit1)


//Chapter 10
// Q1:
let numbers = 7
if (numbers > 10){
    alert("Number is greater than 10")
}
// Q2:
let Numbers = 39
if (Numbers >= 50){
    alert("You are Pass")
}
// Q3:
let Age = 14
if (Age < 18){
    alert("Minor")
}



//Chapter 11
// Q1:
let A = +prompt("Enter first number:")
let B = +prompt("Enter second number:")
if (A > B) {
    alert(A + " is greater than " + B)
} else {
    alert(B + " is NOT greater than " + B)
}
// Q2:
let x = +prompt("Enter first number for equality check:")
let y = +prompt("Enter second number for equality check:")
if (x === y) {
    alert("Numbers are equal")
} else {
    alert("Numbers are not equal")
}
// Q3:
let n1 = +prompt("Enter first number for <= check:")
let n2 = +prompt("Enter second number for <= check:")
if (n1 <= n2) {
    alert(n1 + " is less than or equal to " + n2)
} else {
    alert(n1 + " is NOT less than or equal to " + n2)
}



//Chapter 12
// Q1:
let Marks = 78
if (Marks >= 90){
    alert("You have A grade")
}
else if (Marks >= 70){
    alert("you have B grade")
}
else{
    alert("You have C grade")
}
// Q2:
let Age1 = 17
if (Age1 < 12){
    alert("You are a child")
}
else if (Age1 < 18){
    alert("you are a teen")
}
else{
    alert("You are adult")
}
// Q3:
let temp = 45
if (temp < 50){
    alert("The temperature is too hot!")
}
else if (temp < 30){
    alert("The temperature is so warm!")
}
else if (temp < 10){
    alert("The temperature is so cold!")
}
else{
    alert("Error")
}


//Chapter 13
// Q1:
let n = 23
if (n % 2 === 0){
    alert("The number is even")
}
else{
    alert('The number is odd')
}
// Q2:
let k = 34
if(k >= 50 && k <= 100){
    alert("Valid Marks")
}
// Q3:
let m = 5
if (m % 3 === 0 && m % 5 === 0){
    alert("The number is divisible is 3 and 5")
}
else{
    alert("False")
}


//Chapter 14
// Q1:
let g = 19
let hasID = false
if (g > 18){
    if (hasID === true){
        alert("Allowed")
    }
    else{
        alert("Not Allowed")
    }
}
// Q2:
let num = 8
if (num > 0) {
    if (num % 2 === 0) {
        alert("The number is positive and even")
    } else {
        alert("The number is positive but odd")
    }
} else {
    alert("The number is not positive")
}
// Q2:
let Mark1 = 55
let extraCredit = true
if (Mark1 >= 50) {
    if (extraCredit === true) {
        alert("Marks are passing with extra credit")
    } else {
        alert("Marks are passing without extra credit")
    }
} else {
    alert("Marks are failing")
}


//Chapter 15
// Q1:
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"]
alert(fruits)
// Q2:
let array = ['34','51','21','87','56']
alert("The First element is : " + array[0])
alert("The last element is : " + array[array.length-1  ])


// Chapter 16
let Fruits = ["apple", "banana", "mango"]
// Q1:
Fruits.push("orange")
alert(Fruits)
// Q2:
Fruits.pop(Fruits)
alert(Fruits)
// Q3:
Fruits.unshift("grapes")
Fruits.shift()
alert(Fruits)




//Chapter 17
// Q1:
let namearr = ['sara','4','zainab','34','Ali']
namearr.unshift('35')
console.log("Updated array after inserting new element : " + namearr)
// Q2:
namearr.splice(2,1)
console.log("Updated array after Removing element at index 2 : " + namearr)
// Q3:
namearr.slice(0,4)
console.log("Updated array after Extract a part of array : " + namearr)



//Chapter 18
// Q1:
for (let i = 0; i <= 10; i++) {
    alert(i)
}
// Q2:
let arrays  = ['faiza','fatima','zehra','maheen','sughra']
for (let i = 0; i < arrays.length; i++) {
    alert(arrays[i])
}
// Q3:
for (let i = 0; i <= 10 ; i++) {
    if(i % 2 !== 0){
        alert(i)
    }
    else{
        alert("Hey!")
    }
}


//Chapter 19
// Q1:
let lumbers = [2,4,6,-5,7,-2,3,-10]
for (let i = 0; i < lumbers.length; i++) {
    if(lumbers[i] < 0 ){
        alert("The negtive element is found: " + lumbers[i])
        break
    }
    alert(lumbers[i])
}
// Q2:
let positive = [12,13,14,15,16,17,18,120]
let flag = false
for (let i = 0; i < positive.length; i++) {
    if (positive[i] % 2 === 0){
         flag = true
        alert(" The even numbers are :" + positive[i])
    }
    alert("The flag value : " +flag)
}
// Q3:
let Lumbers = [34,131,46,15,62,19,120]
for (let i = 0; i < Lumbers.length; i++) {
    if (Lumbers[i]  > 50){
        alert("Stopped! Found element > 50 : " + Lumbers[i])
        break
    }
    alert("The condition is false : " + Lumbers[i])
}


//Chapter 20
// Q1:
for (let i = 1; i <= 3 ; i++) {
    for (let j = 1; j <= 0 ; j++) {
        alert(i + " x " + j + " = " + (i * j))
    }
}
// Q2:
let arr2D = [
    [1,2,3]
    [4,5,6]
    [7,8,9]
]
for (let i = 0; i < arr2D; i++) {
    console.log(arr2D[i])
}
// Q3:
let arr1 = [1,2,3]
let arr2 = [4,5]
for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
        let sums =  arr[i] + arr[j]
        alert(`${arr1} + ${arr2} = ${sum}`)
    }
}


//Chapter 21
// Q1:
let string = "Welcome to javascript!"
alert(`String : to uppercase :  ${string.toUpperCase()}`)
// Q2:
let string1 = "Hello Developers!"
alert(`String to lowercase : ${string1.toLowerCase()}`)
// Q3:
let string2 = "Muhammad"
alert("String show first letter capatilized : " + string2.charAt(0).toUpperCase() + string2.slice(1))



//Chapter 22
// Q1:
let word = "Hello"
alert(`String length : ${word.length}`)
// Q2:
let extract = "Programmer"
alert(`Extract 3 charaters of string : ${extract.slice(3,6)}`)
// Q3:
let lastpart = "Javascript"
alert(`Extract last three parts of string : ${lastpart.slice(-3)}`)



//Chapter 23
// Q1:
alert(`Position of a in programmer : ${extract.indexOf(5)}`)
// Q2:
alert(`Position of last character in programmer :  ${extract.lastIndexOf()}`)
// Q3:
let substr = "gram"
if(extract.includes(substr)){
    alert("Yes!,substring exist")
}
else{
    alert("No!,substring exist")
}



//Chapter 24
let str_1 = "Maria"
// Q1:
alert(`The character at index 2 of string "Maria" is ${str_1.indexOf(2)}`)
// Q2:
alert(`last character of string "Maria" is :  ${str_1.lastIndexOf()}`)
// Q3:
let middleIndex = Math.floor(str_1.length / 2)
alert(`Middle character of string "Maria" is ${str_1.charAt(middleIndex)}`)



//Chapter 25
let str_2 = " Hello Maryam"
// Q1:
alert(`Replace one word of string "Maryam" is : ${str_2.replace(3,'i')}`)
// Q2:
let replace = str_2.replace(/a/g,'A')
alert(`Replace the a with A ${replace}`)
// Q3:
let first_1 = (str_2.replace(/^\w+/,'Hi'))
alert(``)