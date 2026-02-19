const num1Txt = document.getElementById("num1");
const num2Txt = document.getElementById("num2");
const resultSum = document.getElementById("sum");
const resultDif = document.getElementById("dif");
const resultPro = document.getElementById("pro");
const resultQuo = document.getElementById("quo");

let sum = 0;

function calculate() {
    if(!(num1Txt.value === "" || num2Txt.value === "")) {
        
        sum = parseInt(num1Txt.value) + parseInt(num2Txt.value);
        resultSum.innerHTML = sum;

        dif = parseInt(num1Txt.value) - parseInt(num2Txt.value);
        resultDif.innerHTML = dif;

        pro = parseInt(num1Txt.value) * parseInt(num2Txt.value);
        resultPro.innerHTML = pro;

        quo = parseInt(num1Txt.value) / parseInt(num2Txt.value);
        resultQuo.innerHTML = quo;
    }
}

function clearEntries() {
    num1Txt.value = "";
    num2Txt.value = ""
    resultSum.innerHTML = "";
    resultDif.innerHTML = "";
    resultPro.innerHTML = "";
    resultQuo.innerHTML = "";



    sum = 0;
    dif = 0;
    pro = 0;
    quo = 0;

}