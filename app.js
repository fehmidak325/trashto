function calculateMoney() {
  var plastic = document.getElementById("plastic").value;
  var paper = document.getElementById("paper").value;
  var iron = document.getElementById("iron").value;

  var total = (plastic * 40) + (paper * 30) + (iron * 80);

  document.getElementById("result").innerText = "You Will Get: " + total + " Rs";
}