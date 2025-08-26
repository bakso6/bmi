const bmiText = document.getElementById("bmi");
const descText = document.getElementById("desc");
const form = document.querySelector("form");

form.addEventListener("submit", handleSubmit);
form.addEventListener("reset", handleReset);

function handleReset() {
  bmiText.textContent = 0;
  bmiText.className = "";
  descText.innerHTML = "N/A";
}

function handleSubmit(e) {
  e.preventDefault();

  const weight = parseFloat(form.weight.value);
  const height = parseFloat(form.height.value);

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    alert("Please enter a valid weight and height");
    return;
  }

  const heightInMeters = height / 100; // cm -> m
  const bmi = weight / Math.pow(heightInMeters, 2);
  const desc = interpretBMI(bmi);
  const caption = getCaption(desc);

  bmiText.textContent = bmi.toFixed(2);
  bmiText.className = desc;
  descText.innerHTML = `You are <strong>${desc}</strong><br>${caption}`;
}

function interpretBMI(bmi) {
  if (bmi < 18.5) {
    return "underweight";
  } else if (bmi < 25) {
    return "normal";
  } else if (bmi < 30) {
    return "overweight";
  } else {
    return "obese";
  }
}

function getCaption(desc) {
  switch (desc) {
    case "underweight":
      return "Berat badanmu termasuk di bawah normal. Konsumsi makanan bergizi seimbang dan pertimbangkan konsultasi dengan spesialis ahli gizi klinik untuk penanganan lebih lanjut.";
    case "normal":
      return "Status gizimu normal. Pertahankan dengan pola makan seimbang dan gaya hidup sehat!";
    case "overweight":
      return "Berat badanmu berada di atas normal. Jaga asupan makan dan aktivitas fisik secara teratur. Konsultasi dengan spesialis gizi klinik untuk membantu rencana penurunan berat badan yang sehat.";
    case "obese":
      return "Berat badanmu berada di atas normal. Jaga asupan makan dan aktivitas fisik secara teratur. Konsultasi dengan spesialis gizi klinik untuk membantu rencana penurunan berat badan yang sehat.";
    default:
      return "";
  }
}