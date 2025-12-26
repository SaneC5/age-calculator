$(document).ready(function () {

  function calculate() {
    let name = $("#name").val();
    let birthdate = $("#birthdate").val();

    if (!name || !birthdate) {
      alert("Please fill all the fields.");
      return;
    }

    let age = calculateExactAge(new Date(birthdate));
    let message = getAgeMessage(age.years);

    $("#result").html(`
      <p><strong>${name}</strong>, You are 
        <strong>${age.years}</strong> Years,
        <strong>${age.months}</strong> Months,
        <strong>${age.days}</strong> Days Old
      </p>
      <p>${message}</p>
    `);
  }

  function calculateExactAge(dob) {
    let today = new Date();

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      let previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += previousMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    return { years, months, days };
  }

  function getAgeMessage(years) {
    if (years <= 5) {
      return "🌱 You are a small child — a beautiful journey has just begun!";
    } 
    else if (years <= 12) {
      return "🚀 You are young and curious — learning and fun are your superpowers!";
    } 
    else if (years <= 18) {
      return "✨ A wonderful age of growth — discovering who you are and who you can become.";
    } 
    else if (years <= 30) {
      return "🔥 Young, energetic, and full of possibilities — the future is wide open!";
    } 
    else if (years <= 50) {
      return "💡 Experience meets ambition — wisdom and strength go hand in hand.";
    } 
    else if (years <= 65) {
      return "🌟 A life rich with experience — your knowledge is your greatest asset.";
    } 
    else {
      return "🏆 A lifetime of stories and wisdom — truly inspiring!";
    }
  }

  $("button").click(function () {
    calculate();
  });

});
