// Load registered users from localStorage
let users = JSON.parse(localStorage.getItem("ekubUsers")) || [
  {fullName:"Alice", monthlyPay:500, received:false},
  {fullName:"Bob", monthlyPay:500, received:false},
  {fullName:"Charlie", monthlyPay:500, received:false}
];

// Load distribution table
function loadDistribution() {
  const tableDiv = document.getElementById("distributionTable");
  if(users.length === 0) {
    tableDiv.innerHTML = "<p>No users registered.</p>";
    return;
  }
  let html = `<table>
    <tr><th>Name</th><th>Monthly Pay</th><th>Status</th></tr>`;
  users.forEach(u => {
    html += `<tr class="${u.received ? 'winner' : ''}">
      <td>${u.fullName}</td>
      <td>${u.monthlyPay}</td>
      <td>${u.received ? 'Received' : 'Pending'}</td>
    </tr>`;
  });
  html += `</table>`;
  document.getElementById("distributionTable").innerHTML = html;
}

// Select monthly winner randomly
let currentWinner = null;
function selectWinner() {
  const pendingUsers = users.filter(u => !u.received);
  if(pendingUsers.length === 0){
    document.getElementById("winnerInfo").innerHTML = "<p>All users received money. Cycle completed.</p>";
    return;
  }
  currentWinner = pendingUsers[Math.floor(Math.random() * pendingUsers.length)];
  document.getElementById("winnerInfo").innerHTML = `<p>Winner this month: <strong>${currentWinner.fullName}</strong></p>`;
}

loadDistribution();
selectWinner();

// Guarantee & Payment
document.getElementById("guaranteeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if(!currentWinner) return alert("No winner selected");

  const file = document.getElementById("guaranteeFile").files[0];
  const paymentMethod = document.getElementById("paymentMethod").value;
  const accountNumber = document.getElementById("accountNumber").value.trim();

  if(!file) return alert("Upload guarantee image first");
  if(!accountNumber) return alert("Enter account number");

  // Simulate sending money
  alert(`✅ Money sent to ${currentWinner.fullName} via ${paymentMethod.toUpperCase()} (Account: ${accountNumber})`);

  // Mark winner as received
  users = users.map(u => {
    if(u.fullName === currentWinner.fullName) u.received = true;
    return u;
  });
  localStorage.setItem("ekubUsers", JSON.stringify(users));

  // Reset form & select next winner
  document.getElementById("guaranteeForm").reset();
  loadDistribution();
  selectWinner();
});


