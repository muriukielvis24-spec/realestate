document.getElementById("results")
const properties = [
    {
        name: "Luxury Family Home",
        price: 45000,
        location: "Westlands",
        type: "House",
        image: "images/house1.jpg"
    },
    {
        name: "Modern Apartment",
        price: 25000,
        location: "Kilimani",
        type: "Apartment",
        image: "images/house2.jpg"
    },
    {
        name: "Bungalow Home",
        price: 60000,
        location: "Karen",
        type: "Bungalow",
        image: "images/house3.jpg"
    }
];

function displayProperties(list) {
    const results = document.getElementById("results");
    results.innerHTML = "";

    if (list.length === 0) {
        results.innerHTML = "<p>No properties found</p>";
        return;
    }

    list.forEach(property => {
        results.innerHTML += `
            <div class="property-card">
                <img src="${property.image}">
                <div class="info">
                    <h3>${property.name}</h3>
                    <p>${property.location}</p>
                    <p>KES ${property.price}</p>
                    <button>View Property</button>
                </div>
            </div>
        `;
    });
}

// SEARCH FUNCTION
function searchProperties() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const type = document.getElementById("typeFilter").value;

    const filtered = properties.filter(p => {
        return (
            (p.name.toLowerCase().includes(keyword) ||
             p.location.toLowerCase().includes(keyword)) &&
            (type === "" || p.type === type)
        );
    });

    displayProperties(filtered);
}

// Load all at start
displayProperties(properties);
    