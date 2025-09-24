var day = document.getElementById("days");
var hour = document.getElementById("hours");
var minute = document.getElementById("minutes");
var second = document.getElementById("seconds");

// Correct date format
var ramadan = moment("2025-02-18 00:00:00", "YYYY-MM-DD HH:mm:ss");

function updateCountdown() {
  var now = moment();

  // If the date already passed, set for next year
  if (ramadan.isBefore(now)) {
    ramadan.add(1, "year");
  }

  var diff = moment.duration(ramadan.diff(now));

  var days1 = Math.floor(diff.asDays());   // total days
  var hours1 = diff.hours();
  var minutes1 = diff.minutes();
  var seconds1 = diff.seconds();

  day.textContent = days1;
  hour.textContent = hours1;
  minute.textContent = minutes1;
  second.textContent = seconds1;
}

setInterval(updateCountdown, 1000);
updateCountdown();
