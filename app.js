const fromDropdown = document.querySelector("#from");
const toDropdown = document.querySelector("#to");
const amount = document.querySelector("#amount");
const msg = document.querySelector(".msg");
const form = document.querySelector("form");
const fromFlag = document.querySelector(".from img");
const toFlag = document.querySelector(".to img");

const dropdown = document.querySelectorAll(".dropdown select");

for ( let select of dropdown){
    for ( let currcode in countryList){
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;
        if(select.name === "from" && currcode === "USD"){
            newoption.selected = "selected";
        } else if(select.name === "to" && currcode === "INR"){
            newoption.selected = "selected";
        }
        select.append(newoption);
    }
}

function updateFlag(){
    let fromCurr = fromDropdown.value ;
    let toCurr = toDropdown.value ;

    let fromCountry = countryList[fromCurr];
    let toCountry = countryList[toCurr];

    fromFlag.src = `https://flagsapi.com/${fromCountry}/flat/64.png` ;
    toFlag.src = `https://flagsapi.com/${toCountry}/flat/64.png` ;
}

fromDropdown.addEventListener("change" , updateFlag);
toDropdown.addEventListener("change" , updateFlag);

updateFlag();




async function getExchangeRates() {
    try {
let URL = `https://api.frankfurter.dev/v2/rate/${fromDropdown.value}/${toDropdown.value}`;
   let response = await fetch(URL);
   if (!response.ok) {
    throw new Error("Unable to fetch exchange rate");
}
   let data = await response.json() ;
   msg.innerText = `1 ${fromDropdown.value}  = ${data.rate} ${toDropdown.value}`;
   let enteredAmount = Number(amount.value);
   let finalAmount = enteredAmount * data.rate ;
    } 
    catch (err){
      msg.innerText = "Something went wrong. Please try again."
      console.log(err);
    }
    
}
fromDropdown.addEventListener("change", getExchangeRates);
toDropdown.addEventListener("change", getExchangeRates);
getExchangeRates();

async function displayConversion() {
    try {
let URL = `https://api.frankfurter.dev/v2/rate/${fromDropdown.value}/${toDropdown.value}`;
   let response = await fetch(URL);
   if (!response.ok) {
    throw new Error("Unable to fetch exchange rate");
}
   let data = await response.json() ;
   let enteredAmount = Number(amount.value);
   let finalAmount = enteredAmount * data.rate ;
 msg.innerText = `${enteredAmount} ${fromDropdown.value} = ${finalAmount} ${toDropdown.value}`;

    } 
    catch (err){
      msg.innerText = "Something went wrong. Please try again."
      console.log(err);
    } 
}

const button = document.querySelector("button");
form.addEventListener("submit" , (event)=>{
    event.preventDefault();
    displayConversion();
});
displayConversion();

