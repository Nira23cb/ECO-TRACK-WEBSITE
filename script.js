const multipliers = {
  car: 0.21,
  flight: 0.12,
  electricity: 0.43,
  meat: 5.0,
};

let activities = [];

function calculateFootprint() {
  const activity = document.getElementById("activity").value;
  const value = parseFloat(document.getElementById("value").value);
  const result = document.getElementById("result");

  if (!activity || isNaN(value)) {
    result.textContent = "⚠️ Please select an activity and enter a valid number.";
    return;
  }

  const emission = (value * multipliers[activity]).toFixed(2);
  result.textContent = `🌿 Estimated Emission: ${emission} kg CO₂`;

  activities.push({ activity, value, emission });
  updateTable();
}

function updateTable() {
  const tbody = document.querySelector("#activityTable tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  let total = 0;
  activities.forEach((item) => {
    const row = `<tr>
      <td>${item.activity}</td>
      <td>${item.value}</td>
      <td>${item.emission}</td>
    </tr>`;
    tbody.innerHTML += row;
    total += parseFloat(item.emission);
  });

  const totalText = document.getElementById("totalEmission");
  if (totalText) {
    totalText.textContent = `🌎 Total Carbon Emission: ${total.toFixed(2)} kg CO₂`;
  }
}
