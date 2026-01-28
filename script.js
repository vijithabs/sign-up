



// function changeclr() {

//     let clr = document.getElementById("name")

//     console.log(clr.innerText);

//     clr.innerText = "java script"

//     clr.style.color = 'blue'


// }
// function mytext() {

//     let text = document.getElementById("mytext")

//     text.innerText = "hello"

//     text.style.color = 'red'
//     text.style.textAlign = 'center'


// }

// let count = 0;
// let counting = document.getElementById("countings")
// function increase() {

//     count++

//     counting.innerText = count
// }



// function decrease() {

//     count--
//     counting.innerText = count


// }

// let count = 0;

// function clrChange() {
//     let textclr = document.getElementById("change")




//     var colour = ["red", "blue", "violet", "green", " purple"];



//     textclr.style.color = colour[count % colour.length]


//     count++;

// }

let position = 0;
let move = document.getElementById("box")

function moving() {
    position++;

    move.style.translate = ` ${position * 10}px 0px `

}

function movings() {
    position--;
    move.style.translate = `${position * 10}px 0px`


}
rotating = 0;
function rotates() {

    rotating++
    move.style.rotate = `${rotating * 10}deg`

}
function rotatess() {

    rotating--
    move.style.rotate = `${rotating * 10}deg`

}

// let text = document.getElementById("text")
// let username = document.getElementById("username")

// function getValue() {
//     console.log(username.value);

//     text.innerText = username.value

// }

let username = document.getElementById("username")
let userkey = document.getElementById("userkey")
let irr = document.getElementById("irr")
let err = document.getElementById("err")
let prr = document.getElementById("prr")

function getUsename() {

    let userRegx = /^[a-zA-Z0-9_]{3,16}$/
    let userresult = userRegx.test(username.value)

    if (userresult) {

        irr.style.visibility = "hidden"


    } else {
        irr.style.visibility = "visible"
    }

}
let email = document.getElementById("email")
let mailkey = document.getElementById("mailkey")

function getEmail() {

    let emailRegx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    let emailresult = emailRegx.test(email.value)

    if (emailresult) {

        err.style.visibility = "hidden"

    } else {
        err.style.visibility = "visible"
    }

}
let password = document.getElementById("password")
let passkey = document.getElementById("passkey")

function getPassword() {

    let passwordRegx = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    let passwordresult = passwordRegx.test(password.value)

    if (passwordresult) {

        prr.style.visibility = "hidden"

    } else {
        prr.style.visibility = "visible"
    }

}

function getData() {
    

    if (userresult) {
        userkey.innerText = username.value
    }


    mailkey.innerText = email.value
    passkey.innerText = password.value


}

