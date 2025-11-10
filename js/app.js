const restaurantsData = [
    {
        id: 1,
        name: "Cantina la 15",
        description: "Embajadores oficiales de la cocina mexicana en Colombia",
        address: "Calle 15 norte #9N-62, Granada",
        image: "https://i.pinimg.com/1200x/8d/51/e9/8d51e9ced1aad8f8233f3cf5e813ebba.jpg"
    },
    {
        id: 2,
        name: "El buen Nino",
        description: "Una pequeña Italia en Cali",
        address: "Avenida 9 norte # 15AN 41, Granada",
        image: "https://i.pinimg.com/736x/3c/a8/29/3ca8298cda2596e80df0272e69e24808.jpg"
    },
    {
        id: 3,
        name: "Sushi Green",
        description: "Comida Asiática, wok & teppan",
        address: "Carrera 34 # 3a 79, parque del perro",
        image: "https://i.pinimg.com/736x/e3/0c/62/e30c627d87b07e1691f4220af63705a2.jpg"
    },
    {
        id: 4,
        name: "Roman Steak House",
        description: "Tenemos una parrilla y sabemos como usarla |vinos| amigos|momentos",
        address: "Calle 3a # 34 57, parque del perro",
        image: "https://i.pinimg.com/1200x/f8/52/81/f85281fbe1e0ce671ee15ea035c5a8c2.jpg"
    }
];

function loadRestaurants() {
    const restaurantsList = document.getElementById('restaurants-list');
    
    if (!restaurantsList) return;
    
    restaurantsList.innerHTML = '';
    
    restaurantsData.forEach(restaurant => {
        const restaurantCard = createRestaurantCard(restaurant);
        restaurantsList.appendChild(restaurantCard);
    });
}

function createRestaurantCard(restaurant) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-3 mb-4';
    
    col.innerHTML = `
        <div class="card restaurant-card h-100">
            <img src="${restaurant.image}" class="card-img-top restaurant-image" alt="${restaurant.name}">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${restaurant.name}</h5>
                <p class="card-text flex-grow-1">${restaurant.description}</p>
                <p class="card-text"><small class="text-muted">${restaurant.address}</small></p>
            </div>
        </div>
    `;
    
    return col;
}

function performSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim().toLowerCase();
    const searchResults = document.getElementById('search-results');
    
    if (!searchResults) return;
    
    searchResults.innerHTML = '';
    
    if (searchTerm === '') {
        searchResults.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-muted">Ingresa un término de búsqueda para encontrar restaurantes.</p>
            </div>
        `;
        return;
    }
    
    const filteredRestaurants = restaurantsData.filter(restaurant => 
        restaurant.name.toLowerCase().includes(searchTerm)
    );
    
    if (filteredRestaurants.length === 0) {
        searchResults.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-muted">No se encontraron restaurantes que coincidan con tu búsqueda.</p>
            </div>
        `;
    } else {
        filteredRestaurants.forEach(restaurant => {
            const restaurantCard = createRestaurantCard(restaurant);
            searchResults.appendChild(restaurantCard);
        });
    }
}

function addNewRestaurant() {
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;
    const address = document.getElementById('address').value;
    const image = document.getElementById('image').value;
    
    if (!name || !description || !address) {
        alert('Por favor completa todos los campos.');
        return;
    }
    
    const newRestaurant = {
        id: restaurantsData.length + 1,
        name: name,
        description: description,
        address: address,
        image: image || 'images/default-restaurant.jpg'
    };
    

    restaurantsData.push(newRestaurant);
    

    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();
    

    document.getElementById('new-restaurant-form').reset();
}

document.addEventListener('DOMContentLoaded', function() {

    if (document.getElementById('restaurants-list')) {
        loadRestaurants();
    }
});