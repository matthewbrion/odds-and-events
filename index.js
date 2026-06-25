let bank = []
let odds = []
let evens = []

function userNumForm () {
    const numForm = document.createElement('form')
    numForm.innerHTML =`
    <label> Enter a number:
        <input name = "Number" required/>
    </label>
    <input id = "submitButton" type = "submit" value = "Add Number"/>
    `
    numForm.addEventListener('submit', (event) => {
        event.preventDefault()
        bank.push(Number(event.target.Number.value))
        render()
    })
    return numForm
}

const sortButtons = () => {
    const buttonDiv = document.createElement('div')
    buttonDiv.innerHTML =`
    <button type="button" id="sort1">Sort 1</button>
    <button type="button" id="sortAll">Sort All</button>
    `
    const sort1Btn = buttonDiv.querySelector('#sort1')
    sort1Btn.addEventListener('click', () => {
        const num = bank.shift()
        if (num% 2 !== 0) {
            odds.push(num)
        } else {
            evens.push(num)
        } 
        render()
    })
    const sortAllBtn = buttonDiv.querySelector('#sortAll')
    sortAllBtn.addEventListener('click', () => {
        for (let i = 0; i < bank.length; i++) {
            const num = bank[i]
        if (num% 2 !== 0) {
            odds.push(num)
        } else {
            evens.push(num)
        }}
        bank = []
        render()
    })
    return buttonDiv
}

const render = () => {
    const newNumForm = document.getElementById('app')
    newNumForm.replaceChildren()
    newNumForm.appendChild(userNumForm())
    newNumForm.appendChild(bankDisplay())
    newNumForm.appendChild(sortButtons())
    newNumForm.appendChild(evensDisplay())
    newNumForm.appendChild(oddsDisplay())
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
    evensBank.textContent = 'Evens'
    evensBank.style.fontSize = '1em'
    for (let i = 0; i < evens.length; i++) {
        let evensNum = document.createElement('li')
        evensNum.textContent = evens[i]
        evensBank.appendChild(evensNum)
    } return evensBank
} 

const oddsDisplay = () => {
    const oddsBank = document.createElement('ul')
    oddsBank.textContent = 'Odds'
    oddsBank.style.fontSize = '1em'
    for (let i = 0; i < odds.length; i++) {
        let oddsNum = document.createElement('li')
        oddsNum.textContent = odds[i]
        oddsBank.appendChild(oddsNum)
    } return oddsBank
} 

render()