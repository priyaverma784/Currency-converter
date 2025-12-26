     const BASE_URL = "https://api.currencyapi.com/v3/latest?apikey=cur_live_QlocNhphKiMxcabA00HXZxrPNTnw9NXi7DLaiJiu";
     const dropdowns = document.querySelectorAll(".dropdown select");
     const btn = document.querySelector("form button");
     const msg = document.querySelector(".msg");
     const fromCurr = document.querySelector(".from select");  
     const toCurr = document.querySelector(".to select");

     for (let select of dropdowns) {
         for (let currcode in countryList) {
             let newoption = document.createElement("option");
             newoption.innerText = currcode;
             newoption.value = currcode;
             if (select.name === "from" && currcode === "USD") {
                 newoption.selected = true;  // Changed to boolean
             } else if (select.name === "to" && currcode === "INR") {
                 newoption.selected = true;
             }
             select.append(newoption);
         }
         select.addEventListener("change", (evt) => {
             updateflag(evt.target);
         });
     }

     const updateExchangerate = async () => {
         let amount = document.querySelector(".amount input");
         let amtvalue = parseFloat(amount.value);
         if (!amtvalue || amtvalue < 1) {
             amtvalue = 1;
             amount.value = "1";
         }
         const URL = `${BASE_URL}&base_currency=${fromCurr.value}`;  // Fixed URL
         try {
             let response = await fetch(URL);
             if (!response.ok) {
                 throw new Error(`API Error: ${response.status}`);
             }
             let data = await response.json();
             let rate = data.data[toCurr.value]?.value || 1;
             let Finalamt = amtvalue * rate;
             msg.innerText = `${amtvalue} ${fromCurr.value} = ${Finalamt.toFixed(2)} ${toCurr.value}`;  // Added .toFixed(2) for decimals
         } catch (error) {
             msg.innerText = "Error fetching rates. Please check your connection.";
             console.error(error);
         }
     };

     const updateflag = (element) => {
         let currcode = element.value;
         let countryCode = countryList[currcode];
         let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
         let img = element.parentElement.querySelector("img");
         img.src = newSrc;
         img.alt = `${currcode} Flag`;  // Added alt
     };

     btn.addEventListener("click", (evt) => {
         evt.preventDefault();
         updateExchangerate();
     });

     window.addEventListener("load", () => {
         updateExchangerate();
     });
     