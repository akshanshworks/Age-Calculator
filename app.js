let btn = document.querySelector('#button');
let inp1 = document.querySelector('.inpDate');
let inp2 = document.querySelector('.inpMonth');
let inp3 = document.querySelector('.inpYear');
let outYear = document.querySelector('.outputYear');
let outMonth = document.querySelector('.outputMonth');
let outDay = document.querySelector('.outputDay');
let inps = document.querySelectorAll('.inp');
for(inp of inps){
    inp.addEventListener('keydown',function (event) {
        if(event.key == 'Enter'){
            if (inp1 && inp2 && inp3) {
                blink(this);
                birthDate();
            } else {
                console.error("Input elements not found. Check your HTML classes and IDs.");
            }
        }
    })
}


btn.addEventListener('click', function () {
    if (inp1 && inp2 && inp3) {
        blink(this);
        birthDate();
    } else {
        console.error("Input elements not found. Check your HTML classes and IDs.");
    }
});

function blink(btn) {
    btn.classList.add('white');
    setTimeout(() => { btn.classList.remove('white'); }, 100);
}

function birthDate() {
    let birthDay = parseInt(inp1.value);
    let birthMonth = parseInt(inp2.value);
    let birthYear = parseInt(inp3.value);

    if (isNaN(birthDay) || isNaN(birthMonth) || isNaN(birthYear) || birthMonth < 1 || birthMonth > 12 || birthDay < 1 || birthDay > 31) {
        alert("Please enter a valid date (DD, MM, YYYY).");
        return;
    }

    let current = new Date();
    let currentDay = current.getDate();
    let currentMonth = current.getMonth() + 1; 
    let currentYear = current.getFullYear();

    const inputDateCheck = new Date(birthYear, birthMonth - 1, birthDay);
    if (inputDateCheck.getTime() > current.getTime()) {
        alert("Birth date cannot be in the future!");
        return;
    }
    
    let years = currentYear - birthYear;
    let months = currentMonth - birthMonth;
    let days = currentDay - birthDay;

    if (days < 0) {
        let prevMonthDays = new Date(currentYear, currentMonth - 1, 0).getDate(); 
        days += prevMonthDays;
        months -= 1;
    }

    if (months < 0) {
        months += 12;
        years -= 1;
    }
    
    outYear.innerText = years;
    outMonth.innerText = months;
    outDay.innerText = days;

}