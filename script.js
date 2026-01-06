"use strict";


const advice = document.getElementById('advice-text');
const btn = document.getElementById('gen-btn');

async function getAdvice () {

    advice.textContent = "gathering wisdom...";

    try {
        const url = "https://api.adviceslip.com/advice"
        const res = await fetch(url);
        const data = await res.json();
        advice.textContent = data.slip.advice;
        console.log(data.slip.advice);
    }  catch (err) {
        console.error(`Error is ${err.message}`);
    }

}

getAdvice();
btn.addEventListener("click",  getAdvice);
