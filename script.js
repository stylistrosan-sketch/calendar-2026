const YEAR = 2026;

function createMonthElement(monthIndex, todayInfo) {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const monthStart = new Date(YEAR, monthIndex, 1);
  const monthEnd = new Date(YEAR, monthIndex + 1, 0);

  const firstDayOfWeek = monthStart.getDay(); // 0 = Sun ... 6 = Sat
  const daysInMonth = monthEnd.getDate();

  const monthEl = document.createElement("article");
  monthEl.className = "month";

  const header = document.createElement("header");
  header.className = "month-header";

  const title = document.createElement("div");
  title.className = "month-name";
  title.textContent = monthNames[monthIndex];

  const meta = document.createElement("div");
  meta.className = "month-meta";
  meta.textContent = `${daysInMonth} days`;

  header.appendChild(title);
  header.appendChild(meta);

  const weekdaysRow = document.createElement("div");
  weekdaysRow.className = "weekdays";
  const weekdayLabels = ["S", "M", "T", "W", "T", "F", "S"];
  weekdayLabels.forEach((label, index) => {
    const wd = document.createElement("div");
    wd.className = "weekday";
    wd.textContent = label;
    weekdaysRow.appendChild(wd);
  });

  const daysGrid = document.createElement("div");
  daysGrid.className = "days";

  // Empty cells before the first day
  for (let i = 0; i < firstDayOfWeek; i++) {
    const empty = document.createElement("div");
    empty.className = "day empty";
    daysGrid.appendChild(empty);
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(YEAR, monthIndex, day);
    const dayOfWeek = date.getDay();

    const dayEl = document.createElement("button");
    dayEl.className = "day";
    dayEl.type = "button";
    dayEl.textContent = String(day);

    // Mark weekends (Saturday = 6, Sunday = 0)
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      dayEl.classList.add("weekend");
    }

    // Mark today if inside 2026
    if (
      todayInfo &&
      todayInfo.year === YEAR &&
      todayInfo.month === monthIndex &&
      todayInfo.date === day
    ) {
      dayEl.classList.add("today");
      dayEl.setAttribute("aria-label", "Today");
    }

    daysGrid.appendChild(dayEl);
  }

  monthEl.appendChild(header);
  monthEl.appendChild(weekdaysRow);
  monthEl.appendChild(daysGrid);

  return monthEl;
}

function renderCalendar() {
  const container = document.getElementById("calendar");
  if (!container) return;

  const now = new Date();
  const todayInfo = {
    year: now.getFullYear(),
    month: now.getMonth(),
    date: now.getDate(),
  };

  for (let month = 0; month < 12; month++) {
    const monthEl = createMonthElement(month, todayInfo);
    container.appendChild(monthEl);
  }
}

document.addEventListener("DOMContentLoaded", renderCalendar);

