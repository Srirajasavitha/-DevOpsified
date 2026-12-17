
// Store cloud service data
let cloudServices = [];

// Default selected category
let selectedCategory = "All";

// Get HTML elements
const comparisonBody = document.getElementById("comparisonBody");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");


// 1. Load Cloud Services from JSON

async function loadServices() {
    try {
        const response = await fetch("data/services.json");

        if (!response.ok) {
            throw new Error("Unable to load cloud services");
        }

        cloudServices = await response.json();

        displayServices(cloudServices);

    } catch (error) {
        console.error("Error:", error);

        comparisonBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center;">
                    Unable to load cloud services.
                    Please refresh the page.
                </td>
            </tr>
        `;
    }
}


// 2. Display Services in Comparison Table

function displayServices(services) {

    comparisonBody.innerHTML = "";

    if (services.length === 0) {
        comparisonBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center;">
                    No matching cloud services found.
                </td>
            </tr>
        `;

        return;
    }

    services.forEach(service => {

        const row = document.createElement("tr");

        const values = [
            service.category,
            service.service,
            service.aws,
            service.azure,
            service.gcp
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        comparisonBody.appendChild(row);
    });
}


// 3. Search and Filter Services

function filterServices() {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    const filteredServices = cloudServices.filter(service => {

        const matchesCategory =
            selectedCategory === "All" ||
            service.category === selectedCategory;

        const matchesSearch =
            service.category.toLowerCase().includes(searchText) ||
            service.service.toLowerCase().includes(searchText) ||
            service.aws.toLowerCase().includes(searchText) ||
            service.azure.toLowerCase().includes(searchText) ||
            service.gcp.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayServices(filteredServices);
}


// 4. Search Input Event

searchInput.addEventListener("input", filterServices);


// 5. Category Filter Button Events

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active style from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight selected button
        button.classList.add("active");

        // Update selected category
        selectedCategory = button.dataset.category;

        // Filter services
        filterServices();
    });
});


// 6. Load Services When Website Opens

loadServices();
