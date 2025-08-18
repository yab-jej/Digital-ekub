const ethiopianMonths = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታህሳስ",
  "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ",
  "ግንቦት", "ሰኔ", "ሀምሌ", "ነሐሴ"
];

// Fill dropdowns
const dueMonthSelect = document.getElementById("due-month");
const paymentMonthSelect = document.getElementById("payment-month");

ethiopianMonths.forEach((m, idx) => {
  let opt1 = document.createElement("option");
  opt1.value = idx + 1;
  opt1.textContent = m;
  dueMonthSelect.appendChild(opt1);

  let opt2 = document.createElement("option");
  opt2.value = idx + 1;
  opt2.textContent = m;
  paymentMonthSelect.appendChild(opt2);
});

// Registration check (simulate DB user status)
let isRegistered = true; // change to false to test redirect

const langData = {
  en: {
    title: "Ekub Penalty Calculator",
    langSelectLabel: "Select Language:",
    notes: [
      "Payments allowed only 30th of each Ethiopian month.",
      "Penalty: 5% of monthly payment per day late after 30th."
    ],
    labels: {
      paymentAmount: "Enter Monthly Payment (ETB):",
      dueMonth: "Due Month:",
      paymentMonth: "Payment Month:",
      paymentDay: "Payment Day (1-30):",
      submit: "Calculate Penalty"
    },
    messages: {
      lateDays: "Late Days:",
      penaltyPercent: "Penalty Percentage:",
      penaltyAmount: "Penalty Amount:",
      totalDue: "Total Due (Payment + Penalty):",
      errorInvalidInput: "Please enter valid months and days.",
      errorEarlyPaymentDay: "Payment must be day30th.",
      errorUnregistered: "You are not registered yet. Redirecting to register page..."
    }
  },
  am: {
    title: "የእቁብ ክፍያ ካልኩሌተር",
    langSelectLabel: "ቋንቋ ይምረጡ:",
    notes: [
      "ክፍያ በ 30ኛ ቀን ብቻ ይፈቀዳል።",
      "ከ30 ቀን በኋላ በቀን 5% ቅጥያ ይተግባራል።"
    ],
    labels: {
      paymentAmount: "የወርሃዊ ክፍያዎን ያስገቡ (ብር):",
      dueMonth: "የሚገባው ወር:",
      paymentMonth: "የክፍያ ወር:",
      paymentDay: "የክፍያ ቀን (1-30):",
      submit: " አስላ"
    },
    messages: {
      lateDays: "የዘገየበት ቀናት:",
      penaltyPercent: "የቅጥያ መቶኛ:",
      penaltyAmount: "የቅጥያ መጠን:",
      totalDue: "አጠቃላይ ክፍያ:",
      errorInvalidInput: "እባክዎ ትክክለኛ ወር እና ቀን ያስገቡ።",
      errorEarlyPaymentDay: "ክፍያ በ30ኛ ቀን መሆን አለበት።",
      errorUnregistered: "እርስዎ አልተመዘገቡም። ወደ ምዝገባ ገፅ ትመራሉ..."
    }
  },
  om: {
    title: "Herrega Adabbii Kaffaltii Ekub",
    langSelectLabel: "Afaan Filadhu:",
    notes: [
      "Kaffaltiin ji'a Itoophiyaa keessatti guyyaa  30 qofa.",
      "Guyyaa 30 booda adabbii 5% guyyaa hunda."
    ],
    labels: {
      paymentAmount: "Kaffaltii Ji'aa Galchi (ETB):",
      dueMonth: "Ji'a Kenname:",
      paymentMonth: "Ji'a Kaffaltii:",
      paymentDay: "Guyyaa Kaffaltii (1-30):",
      submit: "Adabbii Herregi"
    },
    messages: {
      lateDays: "Guyyaa Dabarse:",
      penaltyPercent: "Hir'ina Adabbii:",
      penaltyAmount: "Gatii Adabbii:",
      totalDue: "Waliigalatti Kaffaltii:",
      errorInvalidInput: "Ji'oota fi guyyaa sirriitti galchi.",
      errorEarlyPaymentDay: "Kaffaltii guyyaa 25-30 qofatti ni eeyyamama.",
      errorUnregistered: "Hin galmoofne! Gara fuula galmee geessama..."
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("language");
  const titleEl = document.getElementById("title");
  const labelLangSelect = document.getElementById("label-lang-select");
  const note1 = document.getElementById("note1");
  const note2 = document.getElementById("note2");
  const labelPaymentAmount = document.getElementById("label-payment-amount");
  const labelDueMonth = document.getElementById("label-due-month");
  const labelPaymentMonth = document.getElementById("label-payment-month");
  const labelPaymentDay = document.getElementById("label-payment-day");
  const submitBtn = document.getElementById("submit-btn");

  const results = document.getElementById("results");
  const lateDaysEl = document.getElementById("late-days");
  const penaltyPercentEl = document.getElementById("penalty-percent");
  const penaltyAmountEl = document.getElementById("penalty-amount");
  const totalDueEl = document.getElementById("total-due");
  const errorMsgEl = document.getElementById("error-msg");

  // ✅ New: penalty flag
  let penaltyCalculated = false;

  function updateLanguage(lang) {
    const data = langData[lang];
    titleEl.textContent = data.title;
    labelLangSelect.textContent = data.langSelectLabel;
    note1.textContent = data.notes[0];
    note2.textContent = data.notes[1];

    labelPaymentAmount.textContent = data.labels.paymentAmount;
    labelDueMonth.textContent = data.labels.dueMonth;
    labelPaymentMonth.textContent = data.labels.paymentMonth;
    labelPaymentDay.textContent = data.labels.paymentDay;
    submitBtn.textContent = data.labels.submit;

    results.style.display = "none";
    errorMsgEl.textContent = "";
  }

  langSelect.addEventListener("change", (e) => {
    updateLanguage(e.target.value);
  });
  updateLanguage(langSelect.value);

  document.getElementById("penalty-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = langSelect.value;
    const data = langData[lang];

    if (!isRegistered) {
      alert(data.messages.errorUnregistered);
      window.location.href = "register.html";
      return;
    }

    const monthlyPayment = parseFloat(document.getElementById("payment-amount").value);
    const dueMonth = parseInt(document.getElementById("due-month").value);
    const paymentMonth = parseInt(document.getElementById("payment-month").value);
    const paymentDay = parseInt(document.getElementById("payment-day").value);

    if (isNaN(monthlyPayment) || monthlyPayment <= 0 || isNaN(dueMonth) || isNaN(paymentMonth) || isNaN(paymentDay)) {
      errorMsgEl.textContent = data.messages.errorInvalidInput;
      return;
    }

    let lateDays = (paymentMonth - dueMonth) * 30 + (paymentDay - 30);
    if (paymentDay < 25) {
      errorMsgEl.textContent = data.messages.errorEarlyPaymentDay;
      return;
    }
    if (lateDays < 0) {
      alert("❌ Payment rejected! You cannot pay earlier than the due date.");
      return;
    }

    const penaltyPercent = lateDays * 5;
    const penaltyAmount = (penaltyPercent / 100) * monthlyPayment;
    const totalDue = monthlyPayment + penaltyAmount;

    lateDaysEl.textContent = `${data.messages.lateDays} ${lateDays}`;
    penaltyPercentEl.textContent = `${data.messages.penaltyPercent} ${penaltyPercent}%`;
    penaltyAmountEl.textContent = `${data.messages.penaltyAmount} ${penaltyAmount.toFixed(2)} ETB`;
    totalDueEl.textContent = `${data.messages.totalDue} ${totalDue.toFixed(2)} ETB`;

    results.style.display = "block";

    // ✅ Set flag to allow payment
    penaltyCalculated = true;
  });
});

// Navigation menu
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('active');
}

// Payment buttons
document.addEventListener('DOMContentLoaded', () => {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const telebirrNumber = '+251906507812';
  const mpesaNumber = '+251710692316';
  const cbeAccount = '1000706399775';

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      console.log("Copied to clipboard:", text);
    }).catch(() => {
      console.warn("Clipboard copy failed");
    });
  }

  function showQRCode(data, title) {
    const qrWindow = window.open('', '_blank', 'width=300,height=350');
    qrWindow.document.write(`
      <html>
        <head><title>${title}</title></head>
        <body style="text-align:center; font-family:sans-serif;">
          <h3>${title}</h3>
          <img src="https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(data)}&size=250x250" alt="QR Code">
          <p>${data}</p>
          <small>Scan this QR code to pay</small>
        </body>
      </html>
    `);
  }

  // ✅ Updated: payment buttons require penalty calculation
  document.querySelectorAll('.pay-button')[0].addEventListener('click', (e) => {
    e.preventDefault();
    if (!window.penaltyCalculated) {
      alert("❌ Please calculate your penalty first!");
      return;
    }
    if (isMobile) {
      window.location.href = `tel:*127*${telebirrNumber.replace('+251','')}#`;
    } else {
      copyToClipboard(telebirrNumber);
      showQRCode(telebirrNumber, "Telebirr Payment");
    }
  });

  document.querySelectorAll('.pay-button')[1].addEventListener('click', (e) => {
    e.preventDefault();
    if (!window.penaltyCalculated) {
      alert("❌ Please calculate your penalty first!");
      return;
    }
    if (isMobile) {
      window.location.href = 'tel:*234#';
    } else {
      copyToClipboard(mpesaNumber);
      showQRCode(mpesaNumber, "M-PESA Payment");
    }
  });

  document.querySelectorAll('.pay-button')[2].addEventListener('click', (e) => {
    e.preventDefault();
    if (!window.penaltyCalculated) {
      alert("❌ Please calculate your penalty first!");
      return;
    }
    copyToClipboard(cbeAccount);
    if (!isMobile) {
      showQRCode(cbeAccount, "CBE Payment");
    }
  });
});



