console.log('Objects lesson')


/* 
Data Types:
1. String
2. Number
3. Boolean
4. null
5. undefined
6. Array
7. Object
*/

const myStudent = {
    name: 'Ammar',
    age: 22,
    languages:['English','Arabic']
}

console.log(myStudent)

console.log(myStudent.name)

// changing a key value pair
myStudent.age = 32

console.log(myStudent)

// adding a new key value pair (property)
myStudent.cprNumber = 123456

console.log(myStudent)

delete myStudent.cprNumber

console.log(myStudent)


console.log(myStudent.languages[1])


const allStudents = [
    {
        studentName: 'Ali'
    },
    {
        studentName: 'Waleed'
    },
    {
        studentName: 'Ahmed'
    }
]

console.log(allStudents[1].studentName)


for(let oneStudent of allStudents){
    console.log(`Hello my name is ${oneStudent.studentName}`)
}

for(let i = 0; i< allStudents.length; i++){
    console.log(allStudents[i].studentName)
}
/*
Exercise 1:
Loop through this array of objects
console.log the following string:
"I am [teacherName] and I am from [country]"
*/
const allTeachers =
[
     {teacherName: "Omar", country: 'Saudi Arabia', languages: ['English',' Half Arabic']},
     {teacherName: "Jameela", country: 'Bahrain', languages: ['English','Arabic']},
     {teacherName: "Sayed Hamed", country: 'Bahrain', languages: ['English','Arabic']}
]


// BONUS: print all the languages the teachers speak like follows (Hint: Nested loops):
// "I am [teacherName] and I am from [country] and I speak these languages:"

const newStudent = {
    studentName: 'Mohammad',
    sayHi: function(){
        console.log('Hello Class  I am Mohammad')
    }
}

newStudent.sayHi()



const bankAccount = {
    owner: 'Waleed',
    balance: 75000,
    withdraw: function(amount){
        bankAccount.balance -= amount
    }
}

bankAccount.withdraw(100)
console.log(bankAccount)



const myNums = [1,2,3]

myNums.pop()
myNums.push(10)


console.log(myNums.length)

console.log('Sayed Hamed'.toUpperCase())


bankAccount.deposit = function(amount){
    bankAccount.balance += amount
}