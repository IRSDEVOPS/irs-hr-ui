
// -----------popup---------------//
 window.addEventListener('load', function () {
    setTimeout(function () {
      const myModal = new bootstrap.Modal(document.getElementById('welcomeModal'));
      myModal.show();
    }, 5000); // 5000ms = 5 seconds
  });
//----------------------------- employee dashboard progress chart-----------------//

var options = {
  series: [
      {
          name: "Total Working Hours",
          data: [{ x: "Work Day", y: [6, 18.6] }] // 12h 36m (converted to decimal)
      },
      {
          name: "Productive Hours",
          data: [{ x: "Work Day", y: [6, 14.6] }] // 08h 36m
      },
      {
          name: "Break Hours",
          data: [{ x: "Work Day", y: [14.6, 15] }] // 22m 15s (converted to decimal)
      },
      {
          name: "Overtime",
          data: [{ x: "Work Day", y: [18.6, 20.9] }] // 02h 15m
      }
  ],
  chart: {
      type: "rangeBar",
      height: 155,
      zoom: {
        enabled: false // Disable zooming
    }
  },
  plotOptions: {
      bar: {
          horizontal: true,
          barHeight: "90%"
      }
  },
  colors: ["#343a40", "#23c58f", "#ffc107", "#17a2b8"],
  xaxis: {
      type: "numeric",
      min: 6,
      max: 22,
      tickAmount: 16,
      labels: {
          formatter: function (val) {
            return Number.isFinite(val) ? Math.floor(val) + ":00" : "Time";
          }
      }
  },
  legend: {
      position: "top"
  }
};

var chart = new ApexCharts(document.querySelector("#workHoursChart"), options);
chart.render();

////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////


// ---------------------- Display Date and Time on Employee Dashboard------------------//

function formatDateTime() {
  let now = new Date();

  // Format hours, minutes, and seconds
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert to 12-hour format
  minutes = minutes.toString().padStart(2, "0");
  seconds = seconds.toString().padStart(2, "0");

  // Get day name
  let dayName = now.toLocaleString("en-GB", { weekday: "long" }); // Monday, Tuesday...

  // Format date
  let day = now.getDate();
  let month = now.toLocaleString("en-GB", { month: "short" }); // Aug
  let year = now.getFullYear();

  // Construct final formatted time
  let formattedTime = `${hours}:${minutes}:${seconds} ${ampm}`;
  let formattedDate = `${dayName}, ${month} ${day} ${year}`;

  // Update the timer in the HTML
  document.querySelector(".emp-today-date").textContent = formattedDate;
  document.querySelector(".emp-today-time").textContent = formattedTime;
}


// Update the timer every second
setInterval(formatDateTime, 1000);

// Initialize the timer immediately on page load
formatDateTime();

// ---------------------------- Clock In Clock Out Details --------------------------//

let timerRunning = false;
let elapsedTime = 0;
let interval;
let clockInTimestamp;

function formatTime(date) {
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert 24-hour format to 12-hour
  minutes = String(minutes).padStart(2, "0");
  return `${hours}:${minutes} ${ampm}`;
}

document.getElementById("clockInBtn").addEventListener("click", function () {
  if (!timerRunning) {
    timerRunning = true;
    clockInTimestamp = new Date(); // Store clock-in time
    elapsedTime = 0;

    document.getElementById("clockInTime").textContent = "Clock In: " + formatTime(clockInTimestamp);
    document.getElementById("clockOutBtn").style.display = "block"; // Show Clock Out button

    interval = setInterval(() => {
      let now = new Date();
      let diffInSeconds = Math.floor((now - clockInTimestamp) / 1000);
      let hours = Math.floor(diffInSeconds / 3600);
      let minutes = Math.floor((diffInSeconds % 3600) / 60);
      let seconds = diffInSeconds % 60;

      let formattedTime =
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;

      document.getElementById("clockInBtn").textContent = formattedTime;
    }, 1000);
  }
});

document.getElementById("clockOutBtn").addEventListener("click", function () {
  clearInterval(interval);
  timerRunning = false;

  let clockOutTimestamp = new Date();
  document.getElementById("clockOutTime").textContent = "Clock Out: " + formatTime(clockOutTimestamp);

  let diffInSeconds = Math.floor((clockOutTimestamp - clockInTimestamp) / 1000);
  let hours = Math.floor(diffInSeconds / 3600);
  let minutes = Math.floor((diffInSeconds % 3600) / 60);
  let formattedProductionTime = `${hours}.${String(minutes).padStart(2, '0')} hrs`;

  document.getElementById("productionTime").textContent = "Production: " + formattedProductionTime;
  document.getElementById("clockInBtn").textContent = "Clock In";
  document.getElementById("clockOutBtn").style.display = "none"; // Hide Clock Out button
});

// ------------------------------- Add New Checlist Item ----------------------------//

document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("item-container");

  container.addEventListener("click", function (event) {
    if (event.target.closest(".add-btn-item")) {
      event.preventDefault(); // Prevent form submission

      const currentSection = event.target.closest(".item-section");
      event.target.style.display = "none"; // Hide current add button

      // Create new section
      const newSection = document.createElement("div");
      newSection.classList.add("item-section");

      newSection.innerHTML = `
              <div class="row">
                <div class="col-lg-10 mb-3">
                  <label class="form-label order-no">Order No</label>
                    <select class="form-select order-no" id="validationCustom03" required>
                        <option selected disabled value="">Choose...</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select>
                    <label class="form-label mt-2">Description</label>
                    <input class="form-control" type="text" placeholder="Enter description">
                    <label class="form-label mt-2">Notes</label>
                    <textarea class="form-control" placeholder="Enter notes"></textarea>
                </div>
                <div class="col-lg-2 mb-3">
                    <button class="btn btn-primary mt-2 add-btn-item"><i class="mdi mdi-plus-box-multiple-outline"></i> Add Item</button>
                </div>
            </div>   
              <hr>
          `;

      container.appendChild(newSection);
    }
  });
});



////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////

//------------------------------------- Click Table Row ------------------------------------//

var tableRows1 = document.querySelectorAll('.el-tr');
tableRows1.forEach(function (row) {
  row.addEventListener('click', function () {
    window.location = 'admin-employee-profile.html';
  });
});

////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////

var canvas = document.getElementById("canvas");
var tooltipCanvas = document.getElementById("tooltip-canvas");

var gradientBlue = canvas.getContext('2d').createLinearGradient(0, 0, 0, 150);
gradientBlue.addColorStop(0, '#f5c700');
gradientBlue.addColorStop(1, '#f5c700');

var gradientGreen = canvas.getContext('2d').createLinearGradient(0, 0, 0, 150);
gradientGreen.addColorStop(0, '#069947');
gradientGreen.addColorStop(1, '#069947');
// gradientRed.addColorStop(0, '#FF55B8');
// gradientRed.addColorStop(1, '#FF8787');
window.arcSpacing = 0.15;
window.segmentHovered = false;

function textInCenter(value, label) {
  var ctx = tooltipCanvas.getContext('2d');
  ctx.clearRect(0, 0, tooltipCanvas.width, tooltipCanvas.height)

  ctx.restore();

  // Draw value
  ctx.fillStyle = '#333333';
  ctx.font = '24px sans-serif';
  ctx.textBaseline = 'middle';

  // Define text position
  var textPosition = {
    x: Math.round((tooltipCanvas.width - ctx.measureText(value).width) / 2),
    y: tooltipCanvas.height / 2,
  };

  ctx.fillText(value, textPosition.x, textPosition.y);

  // Draw label
  ctx.fillStyle = '#AAAAAA';
  ctx.font = '8px sans-serif';

  // Define text position
  var labelTextPosition = {
    x: Math.round((tooltipCanvas.width - ctx.measureText(label).width) / 2),
    y: tooltipCanvas.height / 2,
  };

  ctx.fillText(label, labelTextPosition.x, labelTextPosition.y - 20);
  ctx.save();
}

Chart.elements.Arc.prototype.draw = function () {
  var ctx = this._chart.ctx;
  var vm = this._view;
  var sA = vm.startAngle;
  var eA = vm.endAngle;

  ctx.beginPath();
  ctx.arc(vm.x, vm.y, vm.outerRadius, sA + window.arcSpacing, eA - window.arcSpacing);
  ctx.strokeStyle = vm.backgroundColor;
  ctx.lineWidth = vm.borderWidth;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.closePath();
};

var config = {
  type: 'doughnut',
  data: {
    labels: ['Used', 'Remaining'],
    datasets: [
      {
        data: [7, 14],
        backgroundColor: [
          gradientGreen,
          gradientBlue,
        ],
      }
    ]
  },
  options: {
    cutoutPercentage: 80,
    elements: {
      arc: {
        borderWidth: 12,
      },
    },
    legend: {
      display: false,
    },
    animation: {
      onComplete: function (animation) {
        if (!window.segmentHovered) {
          var value = this.config.data.datasets[0].data.reduce(function (a, b) {
            return a + b;
          }, 0);
          var label = 'T O T A L   L E A V E S';

          textInCenter(value, label);
        }
      },
    },
    tooltips: {
      enabled: false,
      custom: function (tooltip) {
        if (tooltip.body) {
          var line = tooltip.body[0].lines[0],
            parts = line.split(': ');
          textInCenter(parts[1], parts[0].split('').join(' ').toUpperCase());
          window.segmentHovered = true;
        } else {
          window.segmentHovered = false;
        }
      },
    },
  },
};

window.chart = new Chart(canvas, config);

function addData(chart, label, data) {
  chart.data.labels.push(label);
  chart.data.datasets.forEach((dataset) => {
    dataset.data.push(data);
  });
  chart.update();
}

document.getElementById('reload').addEventListener('click', function () {
  addData(window.chart, 'TEST', 300);
});
