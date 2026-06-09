

const expressionDisplay =
document.getElementById("expression");

const resultDisplay =
document.getElementById("result");

const historyList =
document.getElementById("historyList");

const clearHistoryBtn =
document.getElementById("clearHistory");

const themeToggle =
document.getElementById("themeToggle");

const buttons =
document.querySelectorAll(".btn");

/* ==========================================
   STATE
========================================== */

let expression = "";

let history =
JSON.parse(
localStorage.getItem(
"aurora-history"
)
) || [];

/* ==========================================
   INIT
========================================== */

renderHistory();

updateDisplay();

/* ==========================================
   DISPLAY
========================================== */

function updateDisplay(){

    expressionDisplay.textContent =
    expression || "0";

    try{

        if(expression !== ""){

            let preview =
            calculateExpression(
            expression
            );

            if(
            preview !== undefined &&
            preview !== null &&
            !isNaN(preview)
            ){

                resultDisplay.textContent =
                preview;
            }

        }else{

            resultDisplay.textContent =
            "0";
        }

    }catch{

        resultDisplay.textContent =
        "0";
    }
}

/* ==========================================
   CALCULATE
========================================== */

function calculateExpression(exp){

    let sanitized =
    exp.replace(/%/g,"/100");

    return Function(
    `"use strict";
    return (${sanitized})`
    )();
}

/* ==========================================
   INPUT
========================================== */

function appendValue(value){

    expression += value;

    updateDisplay();
}

/* ==========================================
   CLEAR
========================================== */

function clearAll(){

    expression = "";

    updateDisplay();
}

/* ==========================================
   DELETE
========================================== */

function deleteLast(){

    expression =
    expression.slice(
    0,
    -1
    );

    updateDisplay();
}

/* ==========================================
   EQUALS
========================================== */

function calculateResult(){

    if(expression === "")
    return;

    try{

        const result =
        calculateExpression(
        expression
        );

        addToHistory(
        expression,
        result
        );

        expression =
        String(result);

        updateDisplay();

    }catch{

        resultDisplay.textContent =
        "Error";
    }
}

/* ==========================================
   HISTORY
========================================== */

function addToHistory(
exp,
result
){

    history.unshift({

        expression:exp,

        result:result,

        date:
        new Date()
        .toLocaleString()

    });

    if(history.length > 50){

        history.pop();
    }

    localStorage.setItem(
    "aurora-history",
    JSON.stringify(history)
    );

    renderHistory();
}

function renderHistory(){

    if(history.length === 0){

        historyList.innerHTML =

        `
        <div class="history-empty">
            No calculations yet
        </div>
        `;

        return;
    }

    historyList.innerHTML = "";

    history.forEach(item=>{

        const div =
        document.createElement("div");

        div.classList.add(
        "history-item"
        );

        div.innerHTML =

        `
        <div class="history-expression">
        ${item.expression}
        </div>

        <div class="history-result">
        = ${item.result}
        </div>
        `;

        div.addEventListener(
        "click",
        ()=>{

            expression =
            item.result
            .toString();

            updateDisplay();
        });

        historyList.appendChild(div);

    });
}

/* ==========================================
   CLEAR HISTORY
========================================== */

clearHistoryBtn
.addEventListener(
"click",
()=>{

    history = [];

    localStorage.removeItem(
    "aurora-history"
    );

    renderHistory();

});

/* ==========================================
   BUTTON EVENTS
========================================== */

buttons.forEach(btn=>{

    btn.addEventListener(
    "click",
    ()=>{

        const value =
        btn.dataset.value;

        const action =
        btn.dataset.action;

        if(value){

            appendValue(value);

            return;
        }

        switch(action){

            case "clear":

                clearAll();

                break;

            case "delete":

                deleteLast();

                break;

            case "equals":

                calculateResult();

                break;
        }

    });

});

/* ==========================================
   KEYBOARD SUPPORT
========================================== */

document
.addEventListener(
"keydown",
(event)=>{

    const key =
    event.key;

    if(
    /^[0-9]$/
    .test(key)
    ){

        appendValue(key);

        return;
    }

    if(
    [
    "+",
    "-",
    "*",
    "/",
    ".",
    "%"
    ].includes(key)
    ){

        appendValue(key);

        return;
    }

    if(
    key === "Enter"
    ){

        event.preventDefault();

        calculateResult();
    }

    if(
    key ===
    "Backspace"
    ){

        deleteLast();
    }

    if(
    key ===
    "Escape"
    ){

        clearAll();
    }

});

/* ==========================================
   THEME TOGGLE
========================================== */

themeToggle
.addEventListener(
"click",
()=>{

    document.body
    .classList
    .toggle(
    "light-theme"
    );

    if(
    document.body
    .classList
    .contains(
    "light-theme"
    )
    ){

        themeToggle.textContent =
        "🌙";

    }else{

        themeToggle.textContent =
        "☀";
    }

});

/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

buttons.forEach(btn=>{

    btn.addEventListener(
    "click",
    function(e){

        const ripple =
        document
        .createElement(
        "span"
        );

        const rect =
        this.getBoundingClientRect();

        const size =
        Math.max(
        rect.width,
        rect.height
        );

        ripple.style.width =
        size + "px";

        ripple.style.height =
        size + "px";

        ripple.style.left =
        e.clientX -
        rect.left -
        size/2 +
        "px";

        ripple.style.top =
        e.clientY -
        rect.top -
        size/2 +
        "px";

        ripple.className =
        "ripple";

        this.appendChild(
        ripple
        );

        setTimeout(
        ()=>{

            ripple.remove();

        },
        600
        );

    });

});

/* ==========================================
   SAFE START
========================================== */

window.onload =
()=>{

    updateDisplay();

};

/* ==========================================
   END
========================================== */