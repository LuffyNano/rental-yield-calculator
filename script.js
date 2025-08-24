function calculateYield() {
  let price = document.getElementById("price").value;
  let rent = document.getElementById("rent").value;
  let expenses = document.getElementById("expenses").value;

  if (!price || !rent) {
    alert("Please enter property price and monthly rent.");
    return;
  }

  price = parseFloat(price);
  rent = parseFloat(rent);
  expenses = expenses ? parseFloat(expenses) : 0;

  let annualRent = rent * 12;
  let netIncome = annualRent - expenses;
  let rentalYield = (netIncome / price) * 100;
  let paybackPeriod = (price / netIncome).toFixed(1);

  document.getElementById("result").style.display = "block";
  document.getElementById("result").innerHTML = `
    <h3>📊 Results:</h3>
    <p><b>Annual Rent:</b> ₹${annualRent.toLocaleString()}</p>
    <p><b>Net Income (After Expenses):</b> ₹${netIncome.toLocaleString()}</p>
    <p><b>Rental Yield:</b> ${rentalYield.toFixed(2)}%</p>
    <p><b>Payback Period:</b> ${paybackPeriod} years</p>
  `;
}
