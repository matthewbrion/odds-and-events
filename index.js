let bank = []
let odds = []
let evens = []

function userNumForm () {
    const numForm = document.createElement('form')
    numForm.innerHTML =`
    <label> Enter a number:
        <input name = "Number" required/>
    </label>
    <input id = "submitButton" type = "submit" value = "Deposit your number!"/>
    `
    numForm.addEventListener('submit', (event) => {
        event.preventDefault()
        bank.push(event.target.Number.value)
        render()
    })
    return numForm
}

const render = () => {
    const newNumForm = document.getElementById('app')
    newNumForm.replaceChildren()
    newNumForm.appendChild(userNumForm())
    newNumForm.appendChild(bankDisplay())
}

const bankDisplay = () => {
    const numBank = document.createElement('ul')
    for (let i = 0; i < bank.length; i++) {
        let bankNum = document.createElement('li')
        bankNum.textContent = bank[i]
        numBank.appendChild(bankNum)
    } return numBank
} 

const evensDisplay = () => {
    const evensBank = document.createElement('ul')
    for (let i = 0; i < evens.length; i++) {
        let evensNum = document.createElement('li')
        evensNum.textContent = evens[i]
        evensBank.appendChild(evensNum)
    } return evensBank
} 

const oddsDisplay = () => {
    const oddsBank = document.createElement('ul')
    for (let i = 0; i < odds.length; i++) {
        let oddsNum = document.createElement('li')
        oddsNum.textContent = odds[i]
        oddsBank.appendChild(oddsNum)
    } return oddsBank
} 

render()