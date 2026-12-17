
function displayPoem(response) {
  console.log = "Poem Generated";

    new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 1,
    cursor: "",
  });

}

function generatePoem(event) {
    event.preventDefault();
let instructionsInput = document.querySelector("#user-instructions");
let apiKey = "7o9b9a0fa20etb1004cfb532bb25334f";
let prompt = `User instructions: Generate a short poem in english about whats refer on ${instructionsInput.value}`;
let context = "You are a romantic poem expert that likes to write short poems. Generate a 4 line poem in basic HTML. Make sure to follow the user instructions, and sign at the end of the poem with SheCodes AI using a <strong> value and on a separate line.";
let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

let poemElement = document.querySelector("#poem");
poemElement.classList.remove("hidden");
poemElement.innerHTML = `<span class="generating">Generating poem about ${instructionsInput.value}</span>`;

console.log("Generating poem");
console.log(`Prompt: ${prompt}`);
console.log(`Context: ${context}`);

axios.get(apiUrl).then(displayPoem);
}

let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);