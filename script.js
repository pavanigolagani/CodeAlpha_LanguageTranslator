async function translateText() {

    const text = document.getElementById("inputText").value;
    const from = document.getElementById("fromLanguage").value;
    const to = document.getElementById("toLanguage").value;

    const output = document.getElementById("outputText");

    if (text.trim() === "") {
        output.innerText = "Please enter some text!";
        return;
    }

    output.innerText = "Translating...";

    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;

        const response = await fetch(url);
        const data = await response.json();

        output.innerText = data.responseData.translatedText;

    } catch (error) {
        output.innerText = "Translation failed. Please try again.";
    }
}