const BASE_URL = "https://cdn.jsdelivr.net/npm/js-currency-converter@2.0.0/src/js-currency-converter.min.js";


const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".form select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
for (let select of dropdown) {
    for (currcode in countryList) {
        newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;

        if (select.name === "from" && currcode === "USD") {
            newoption.selected = "selected";
        }
        else if (select.name === "to" && currcode === "PKR") {
            newoption.selected = "selected";
        }
        select.append(newoption);
    }
    select.addEventListener("change", (evt) => {
        updateflag(evt.target);
    })
}
const updateflag = (element) => {
    let currcode = element.value;
    let countrycode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    console.log(amtval);
    if (amtval === "" || amtval < 1) {
        amtval = 1;
        amount.value = "1";

    }
    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}/${tocurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[tocurr.value.toLowerCase()];
    console.log(rate);
    let finalamount = amtval * rate;
    msg.innerText = `${amtval} ${fromcurr.value}= ${finalamount} ${tocurr.value}`;

});


