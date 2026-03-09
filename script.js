function calculateAge(name, birthYear, currentYear) {
    var age = currentYear - birthYear
    return name, "Your age is", age
}
var name = prompt("Enter your name:")
var birthYear = +prompt("Enter your birthYear:")
var currentYear = +prompt("Enter your currentYear:")

console.log(name + ", Your age is " + calculateAge(name, birthYear, currentYear));

function mathQuiz() {
    let count = +prompt("How many quetions u want to solve: ")
    if (isNaN(count)) {
        alert("Enter number please")
        return
    }
    const operators = ["+", "-", "*", "/"]
    for (let i = 0; i < count; i++) {
        let num2 = Math.round(Math.random() * 100) + 1
        let num1 = Math.round(Math.random() * 100) + 1
        let randOper = operators[Math.round(Math.random() * operators.length)]
        let correctAnswer
        if (randOper === "+") {
            correctAnswer = num1 + num2
        } else if (randOper === "-") {
            correctAnswer = num1 - num2
        } else if (randOper === "*") {
            correctAnswer = num1 * num2
        } else if (randOper === "/") {
            correctAnswer = num1 / num2
        }
        let userAnswer = prompt(num1 + " " + randOper + " " + num2 + " =?")
        if (userAnswer == correctAnswer) {
            alert("Your answer correct - " + userAnswer)
        } else {
            alert("Your answer wrong - " + userAnswer + ". Correct answer is " + correctAnswer + "!")

        }
    }
}
mathQuiz()
