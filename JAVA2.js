document.getElementById('startTest').addEventListener('click', function() {
    let score = 0;

    let sleep = parseInt(prompt("How many hours do you sleep per day?"));
    if (!isNaN(sleep) && sleep >= 4) {
        score += 1;
    }
    
    let freind = prompt("Do you have freinds? (yes/no)").toLowerCase();
    if (freind === "yes") {
        score += 1;
    }

    let tired = prompt("Do you get tired? (yes/no)").toLowerCase();
    if (tired === "yes") {
        score += 1;
    }

    let mathAnswer = parseInt(prompt("What is 2 + 2?"));
    if (mathAnswer === 4) {
        score += 1;
    }
    let resultText = "";
    if (score >= 3) {
        resultText = "✅ You are definitely human!";
    } else if (score >= 1) {
        resultText = "🤖 Half human, half robot!";
    } else {
        resultText = "⚠️ Robot detected!";
    }

    document.getElementById('result').textContent = resultText;
});