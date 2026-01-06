"use strict";


const adviceText = document.getElementById('advice-text');
const btn = document.getElementById('gen-btn');

/**
 * Fetches advice from the Advice Slip API and updates the UI.
 * @returns {Promise<void>}
 */
async function getAdvice () {

    adviceText.textContent = "gathering wisdom...";
    const date = Date.now();

    try {
        const url = `https://api.adviceslip.com/advice?timestamp=${date}`;
        const res = await fetch(url);
        /** @type {{slip: {id: number, advice: string}}} */
        const data = await res.json();
        adviceText.textContent = data.slip.advice;
        console.log(data.slip.advice);
    }  catch (err) {
        console.error(`Error is ${err.message}`);
    }

}

getAdvice().catch(err => console.error(err));

btn.addEventListener("click", () => {
    getAdvice().catch(err => console.error(err));
});
