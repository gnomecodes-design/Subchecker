const STORAGE_KEY = 'subcheck_items_v1';
let subscriptions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const form = document.getElementById('sub-form');
const nameInput = document.getElementById('service-name');
const costInput = document.getElementById('service-cost');
const cycleSelect = document.getElementById('billing-cycle');
const dateInput = document.getElementById('renewal-date');
const monthlyTotalEl = document.getElementById('monthly-total');
const annualTotalEl = document.getElementById('annual-total');
const subListEl = document.getElementById('sub-list');

function saveSubscriptions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
}

function getDaysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const renewal = new Date(`${dateString}T00:00:00`);
  const diffMs = renewal - today;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const cost = parseFloat(costInput.value);
  const cycle = cycleSelect.value;
  const renewalDate = dateInput.value;

  if (!name || Number.isNaN(cost) || cost < 0 || !renewalDate) return;

  subscriptions.push({
    id: Date.now().toString(),
    name,
    cost,
    cycle,
    renewalDate,
  });

  form.reset();
  saveSubscriptions();
  render();
});

function deleteSubscription(id) {
  subscriptions = subscriptions.filter((item) => item.id !== id);
  saveSubscriptions();
  render();
}

function render() {
  let monthlyTotal = 0;
  let annualTotal = 0;

  subscriptions.forEach((item) => {
    if (item.cycle === 'monthly') {
      monthlyTotal += item.cost;
      annualTotal += item.cost * 12;
    } else {
      monthlyTotal += item.cost / 12;
      annualTotal += item.cost;
    }
  });

  monthlyTotalEl.textContent = `£${monthlyTotal.toFixed(2)}`;
  annualTotalEl.textContent = `£${annualTotal.toFixed(2)}`;

  const sorted = [...subscriptions].sort(
    (a, b) => new Date(a.renewalDate) - new Date(b.renewalDate)
  );

  subListEl.innerHTML = '';
  sorted.forEach((item) => {
    const daysLeft = getDaysUntil(item.renewalDate);
    let warningBadge = '';

    if (daysLeft >= 0 && daysLeft <= 7) {
      const label =
        daysLeft === 0
          ? 'Renews today!'
          : `Due in ${daysLeft} day${daysLeft === 1 ? '' : 's'}!`;
      warningBadge = `<span class="badge urgent-badge">${label}</span>`;
    } else if (daysLeft < 0) {
      warningBadge = `<span class="badge">Passed (${item.renewalDate})</span>`;
    }

    const cycleLabel = item.cycle === 'monthly' ? '/mo' : '/yr';
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${item.name}</strong> — £${item.cost.toFixed(2)}${cycleLabel}
      <span>(Next date: ${item.renewalDate})</span>
      ${warningBadge}
      <button type="button" onclick="deleteSubscription('${item.id}')">Remove</button>
    `;
    subListEl.appendChild(li);
  });
}

render();