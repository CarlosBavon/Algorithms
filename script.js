function analyzeSentence() {
    let sentence = document.getElementById("sentence").value;

    let length = 0;
    let words = 1; // start with 1 because the first word comes before the first space
    let vowels = 0;
    let vowelsList = "aeiouAEIOU";

    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i];

        // Stop at the period
        if (char === '.') {
            break;
        }

        // Count length
        length++;

        // Count words
        if (char === ' ') {
            words++;
        }

        // Count vowels
        if (vowelsList.includes(char)) {
            vowels++;
        }
    }

    document.getElementById("output").innerHTML = `
        <strong>Results:</strong><br>
        Length of sentence: ${length}<br>
        Number of words: ${words}<br>
        Number of vowels: ${vowels}
    `;
}