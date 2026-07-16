const factButton = document.getElementById("factButton");
const funFact = document.getElementById("funFact");

factButton.addEventListener("click", function () {

    if (funFact.classList.contains("hidden")) {

        funFact.classList.remove("hidden");
        factButton.textContent = "Hide Fun Fact";

    } else {

        funFact.classList.add("hidden");
        factButton.textContent = "Show Fun Fact";

    }

});