// BAR CHART
const barCtx = document.getElementById("barChart");

new Chart(barCtx, {
    type: "bar",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
            label: "Sales ($)",
            data: [12000, 15000, 10000, 18000, 20000, 22000],
            backgroundColor: [
                "#ff6384",
                "#36a2eb",
                "#ffce56",
                "#4bc0c0",
                "#9966ff",
                "#ff9f40"
            ],
            borderRadius: 10
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        }
    }
});

// LINE CHART
const lineCtx = document.getElementById("lineChart");

new Chart(lineCtx, {
    type: "line",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
            label: "Visitors",
            data: [3000, 4000, 3500, 4500, 4800, 5200],
            borderColor: "#36a2eb",
            backgroundColor: "rgba(54,162,235,0.2)",
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: "#36a2eb"
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        }
    }
});

// PIE CHART
const pieCtx = document.getElementById("pieChart");

new Chart(pieCtx, {
    type: "pie",
    data: {
        labels: ["Desktop", "Tablet", "Mobile"],
        datasets: [{
            data: [55, 20, 25],
            backgroundColor: [
                "#ff6384",
                "#36a2eb",
                "#9966ff"
            ]
        }]
    },
    options: {
        responsive: true
    }
});
