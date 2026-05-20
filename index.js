let hScore = document.getElementById("home-score")
let gScore = document.getElementById("guest-score")

let homeCount = 0
let guestCount = 0

function add1Home(){
    homeCount += 1
    hScore.textContent = homeCount
}
function add2Home(){
    homeCount += 2
    hScore.textContent = homeCount
}
function add3Home(){
    homeCount += 3
    hScore.textContent = homeCount

}


function add1Guest(){
    guestCount += 1
    gScore.textContent = guestCount
}
function add2Guest(){
    guestCount += 2
    gScore.textContent = guestCount
}
function add3Guest(){
    guestCount += 3
    gScore.textContent = guestCount
}



function resetHome(){
    homeCount = 0
    hScore.textContent = 0
}
function resetGuest(){
    guestCount = 0
    gScore.textContent = 0
}