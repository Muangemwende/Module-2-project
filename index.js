const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const result = document.getElementById("result");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const word = input.value.trim();

  if (word === "") {
    result.innerHTML = "<p class='error'>Please enter a word</p>";
    return;
  }

  fetchWord(word);
});

function fetchWord(word) {
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(res => {
      if (!res.ok) {
        throw new Error("Word not found");
      }
      return res.json();
    })
    .then(data => displayWord(data))
    .catch(err => {
      result.innerHTML = `<p class="error">${err.message}</p>`;
    });
}

function displayWord(data) {
  const wordData = data[0];

  const word = wordData.word;
  const phonetic = wordData.phonetic || "N/A";

  const meaning = wordData.meanings[0];
  const definition = meaning.definitions[0].definition;
  const example = meaning.definitions[0].example || "No example available";
  const synonyms = meaning.synonyms.join(", ") || "None";

  const audio = wordData.phonetics.find(p => p.audio)?.audio;

  result.innerHTML = `
    <h2>${word}</h2>
    <p><strong>Pronunciation:</strong> ${phonetic}</p>
    <p><strong>Definition:</strong> ${definition}</p>
    <p><strong>Example:</strong> ${example}</p>
    <p><strong>Synonyms:</strong> ${synonyms}</p>
    ${audio ? `<button onclick="playAudio('${audio}')">Play Audio</button>` : ""}
  `;
}

function playAudio(src) {
  const audio = new Audio(src);
  audio.play();
}