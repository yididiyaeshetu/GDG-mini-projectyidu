document.getElementById('checkBudget').addEventListener('click', function() {
    // Get values from input fields
    let budget = parseFloat(document.getElementById('budget').value);
    let price = parseFloat(document.getElementById('price').value);
    let savings = parseFloat(document.getElementById('savings').value) || 0;

    // Validate input
    if (isNaN(budget) || isNaN(price)) {
        document.getElementById('result').textContent = "❌ Please enter valid budget and price numbers!";
        document.getElementById('result').style.color = "red";
        return;
    }

    let totalAvailable = budget + savings;

    // Decide
    if (price <= totalAvailable) {
        document.getElementById('result').textContent = "✅ You can afford this item!";
        document.getElementById('result').style.color = "green";
    } else {
        document.getElementById('result').textContent = "❌ Sorry, you cannot afford this item.";
        document.getElementById('result').style.color = "red";
    }
});