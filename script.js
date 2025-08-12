const API_URL = 'https://fakestoreapi.com/products';

async function fetchData() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data;
}

function displayTable(data) {
  const tbody = document.getElementById('product-table-body');
  tbody.innerHTML = '';

  data.forEach(product => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td data-label="Title">${product.title}</td>
      <td data-label="Category">${product.category}</td>
      <td data-label="Price">${product.price.toFixed(2)}</td>
      <td data-label="Rating">${product.rating.rate} ⭐</td>
    `;
    tbody.appendChild(tr);
  });
}

function displayStats(data) {
  const prices = data.map(p => p.price);
  const avg = (prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2);
  const high = Math.max(...prices).toFixed(2);
  const low = Math.min(...prices).toFixed(2);

  document.getElementById('avg-price').textContent = avg;
  document.getElementById('high-price').textContent = high;
  document.getElementById('low-price').textContent = low;
}

function displayChart(data) {
  const categoryCounts = {};
  data.forEach(product => {
    categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1;
  });

  const ctx = document.getElementById('categoryChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(categoryCounts),
      datasets: [{
        label: 'Product Count',
        data: Object.values(categoryCounts),
        backgroundColor: '#007bff'
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0
          }
        }
      }
    }
  });
}

async function init() {
  const data = await fetchData();
  displayStats(data);
  displayChart(data);
  displayTable(data);
}

init();
