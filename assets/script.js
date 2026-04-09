// ========================
// MODAL FUNCTIONS
// ========================

function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.add('show');
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.remove('show');
}

function openRegisterModal() {
    const modal = document.getElementById('registerModal');
    modal.classList.add('show');
}

function closeRegisterModal() {
    const modal = document.getElementById('registerModal');
    modal.classList.remove('show');
}

function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('show');
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('show');
}

// Cerrar modal cuando se hace clic fuera
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const bookingModal = document.getElementById('bookingModal');
    
    if (event.target == loginModal) {
        loginModal.classList.remove('show');
    }
    if (event.target == registerModal) {
        registerModal.classList.remove('show');
    }
    if (event.target == bookingModal) {
        bookingModal.classList.remove('show');
    }
}

// ========================
// HOTELS DATA
// ========================

const hotelsData = [
    {
        id: 1,
        name: "Hotel Plaza Mayor",
        location: "Madrid, España",
        country: "España",
        price: 250,
        rating: 5,
        image: "https://static.leonardo-hotels.com/image/RCTWN_LHMADCC_02_March17_4000x2600_eab6a74cd2713497db0d4696da8f9fd3_2048x1331_desktop_2.jpg",
        description: "Elegante hotel boutique en el corazón de España con vistas espectaculares a la Plaza Mayor. Ubicado en el centro histórico de Madrid.",
        cityDescription: "Madrid es la capital vibrante de España, conocida por su arte, arquitectura y vida nocturna. La Plaza Mayor es el corazón histórico de la ciudad, rodeada de cafés y tiendas tradicionales. Disfruta de los museos del Prado, Reina Sofía y Thyssen-Bornemisza, o pasea por el Parque del Retiro.",
        roomType: "Suite Deluxe",
        roomCapacity: "2-3 Personas",
        roomSize: "45m²",
        shortRoomDescription: "Espaciosa suite con cama king size, baño de mármol, mini bar y acceso a terraza privada con vistas a la plaza.",
        lat: 40.4168,
        lng: -3.7038,
        galleryImages: [
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/818508546.jpg?k=c010cf8d60a54b3295c2085724c6cd13e870a5167ba041ee9c134c614b5c9811&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/816776577.jpg?k=169c49abcea6f1b0adb68d103d3aae417fd4be59590502bdfa637026ce77d514&o=",
            "https://static.leonardo-hotels.com/image/RCTWN_LHMADCC_02_March17_4000x2600_eab6a74cd2713497db0d4696da8f9fd3_2048x1331_desktop_2.jpg",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/818508591.jpg?k=f0e32a8bec169ee93433da44cbfe79c4a561eea0057c4a8ed9a96bd45915539e&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max500/818507965.jpg?k=6813d1fd0d6ba416e89bf3ece556d01d64a25d4ebfebe77c7a3da9df3634aef9&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/818508494.jpg?k=8ff37527db363f07c51d2e53e67e327708f6f00c28b7d3ae4a17973a15bdfc1b&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/816776619.jpg?k=9d10dbb0f6e9dd593dc3df5e0931440cb56a87ec83df5ec486602a6d24832b61&o="
        ]
    },
    {
        id: 2,
        name: "Hotel Mediterranean Vista",
        location: "Barcelona, España",
        country: "España",
        price: 220,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=350&fit=crop",
        description: "Resort exclusivo junto a la playa con acceso directo al mar Mediterráneo. Perfecto para disfrutar del clima cálido de Barcelona.",
        cityDescription: "Barcelona es una ciudad costera con una mezcla única de arquitectura gótica y modernismo. Visita la Sagrada Familia, el Parque Güell y las Ramblas. El clima mediterráneo permite disfrutar de playas hermosas y vida al aire libre durante todo el año.",
        roomType: "Habitación Superior",
        roomCapacity: "2-3 Personas",
        roomSize: "40m²",
        shortRoomDescription: "Habitación moderna con conexión a Internet, baño equipado y balcón privado con vistas al mar Mediterráneo.",
        lat: 41.3874,
        lng: 2.1686,
        galleryImages: [
            "https://images.unsplash.com/photo-1455849318169-8d92f0b320e2?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1576520473520-ab7dd9c3db4e?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1512207736139-c1cdd34c5f95?w=800&h=500&fit=crop"
        ]
    },
    {
        id: 3,
        name: "Hotel Eiffel Tower Luxury",
        location: "París, Francia",
        country: "Francia",
        price: 350,
        rating: 5,
        image: "https://images.unsplash.com/photo-1520763185298-1b434c919abe?w=500&h=350&fit=crop",
        description: "Lujoso hotel con vistas a la Torre Eiffel. Ubicado en pleno corazón de París con acceso a los principales monumentos.",
        cityDescription: "París, la Ciudad de la Luz, es la capital romántica de Francia conocida por su arquitectura clásica, arte y gastronomía. Visita el Louvre, la Catedral de Notre-Dame y pasea por los Campos Elíseos. El Sena ofrece cruceros pintorescos por toda la ciudad.",
        roomType: "Suite Presidencial",
        roomCapacity: "2-4 Personas",
        roomSize: "55m²",
        shortRoomDescription: "Suite de lujo con vistas panorámicas a la Torre Eiffel, sala de estar separada, mármol italiano y bañera jacuzzi.",
        lat: 48.8566,
        lng: 2.3522,
        galleryImages: [
            "https://images.unsplash.com/photo-1551387741-ee30eb683a6d?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1520763185298-1b434c919abe?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1578654377249-e339b45bbc8c?w=800&h=500&fit=crop"
        ]
    },
    {
        id: 4,
        name: "Hotel Bell Tower Firenze",
        location: "Florencia, Italia",
        country: "Italia",
        price: 280,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=350&fit=crop",
        description: "Histórico hotel renacentista con vistas al Duomo de Florencia. Una experiencia única en la capital del arte italiano.",
        cityDescription: "Florencia es la cuna del Renacimiento italiano, famosa por su arquitectura medieval y colecciones de arte. Visita la Catedral de Santa María del Fiore (Duomo), la Galería Uffizi y el Ponte Vecchio. Pasea por las calles empedradas del centro histórico.",
        roomType: "Suite Gran",
        roomCapacity: "2-3 Personas",
        roomSize: "50m²",
        shortRoomDescription: "Suite elegante con balcón con vistas al Duomo, muebles antiguos, baño de mármol y servicio personalizado.",
        lat: 43.7696,
        lng: 11.2558,
        galleryImages: [
            "https://images.unsplash.com/photo-1539167267869-290f93b38ae4?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop"
        ]
    },
    {
        id: 5,
        name: "Hotel Venice Dreams",
        location: "Venecia, Italia",
        country: "Italia",
        price: 310,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=500&h=350&fit=crop",
        description: "Encantador hotel en una isla privada de Venecia. Acceso por góndola a los principales canales y lugares turísticos.",
        cityDescription: "Venecia es una ciudad única construida sobre islas en la Laguna de Venecia. Viaja en góndola por los famosos canales, visita la Basílica de San Marcos y la Plaza San Marcos. La arquitectura medieval y el ambiente romántico hacen de esta ciudad un destino inolvidable.",
        roomType: "Suite de Lujo",
        lat: 45.4408,
        lng: 12.3155,
        roomCapacity: "2-3 Personas",
        roomSize: "48m²",
        shortRoomDescription: "Suite frente al canal con vistas a los palacios venecianos, decoración original y acceso a terraza con vista al agua.",
        galleryImages: [
            "https://images.unsplash.com/photo-1488912257235-78519ac4b51c?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1590080876598-635906725360?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=800&h=500&fit=crop"
        ]
    },
    {
        id: 6,
        name: "Hotel Big Ben Heritage",
        location: "Londres, Reino Unido",
        country: "Reino Unido",
        price: 300,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=350&fit=crop",
        lat: 51.5074,
        lng: -0.1278,
        description: "Distinguido hotel victoriano a pasos del Big Ben. Centro histórico de Londres con fácil acceso al Parlamento.",
        cityDescription: "Londres, la capital del Reino Unido, combina historia milenaria con modernidad. Visita el Big Ben, la Abadía de Westminster, el Palacio de Buckingham y la Torre de Londres. El río Támesis ofrece vistas icónicas y paseos en barco.",
        roomType: "Habitación Principal",
        roomCapacity: "2-3 Personas",
        roomSize: "42m²",
        shortRoomDescription: "Habitación victoriana con cañones estilo clásico, baño equipado moderno y ventanas con vistas a Westminster.",
        galleryImages: [
            "https://images.unsplash.com/photo-1509641550566-482c8665fbf8?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1576020844519-40cf8ee9b113?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1618778712562-8f7293b80b25?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1559606244-481473cf9871?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1578654377249-e339b45bbc8c?w=800&h=500&fit=crop"
        ]
    },
    {
        id: 7,
        name: "Hotel Amsterdam Gardens",
        location: "Ámsterdam, Países Bajos",
        country: "Países Bajos",
        price: 200,
        lat: 52.3676,
        lng: 4.9041,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=350&fit=crop",
        description: "Acogedor hotel con vista a los canales de Ámsterdam. Ideal para explorar los museos y la cultura local.",
        cityDescription: "Ámsterdam es famosa por sus hermosos canales, arquitectura holandesa clásica y ambiente liberal. Alquila una bicicleta para explorar la ciudad, visita los museos de Van Gogh y Anne Frank. Los canales ofrecen desayunos pintorescos.",
        roomType: "Habitación Estándar",
        roomCapacity: "2 Personas",
        roomSize: "35m²",
        shortRoomDescription: "Habitación acogedora con vistas al canal, baño privado y acceso a bike sharing del hotel.",
        galleryImages: [
            "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1564540570841-fc12d4ae4674?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1520763185298-1b434c919abe?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1578654377249-e339b45bbc8c?w=800&h=500&fit=crop"
        ]
    },
    {
        id: 8,
        name: "Hotel Sagrada Familia Barcelona",
        location: "Barcelona, España",
        lat: 41.4036,
        lng: 2.1743,
        country: "España",
        price: 240,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=350&fit=crop",
        description: "Moderno hotel con vistas a la Sagrada Familia. Ubicado estratégicamente para visitar las atracciones principales.",
        cityDescription: "Barcelona combina modernismo arquitectónico con playas de arena fina. La Sagrada Familia es una obra maestra de Gaudí que debes ver. Disfruta del Parque Güell, el Barrio Gótico y las playas de Barceloneta.",
        roomType: "Suite Superior",
        roomCapacity: "2-3 Personas",
        roomSize: "44m²",
        shortRoomDescription: "Suite moderna con ventanales hacia la Sagrada Familia, televisión inteligente y baño con lluvia.",
        galleryImages: [
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1576020844519-40cf8ee9b113?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1618778712562-8f7293b80b25?w=800&h=500&fit=crop"
        ]
    },
    {
        id: 9,
        lat: 47.3769,
        lng: 8.5472,
        name: "Hotel Swiss Alps",
        location: "Zúrich, Suiza",
        country: "Suiza",
        price: 380,
        rating: 5,
        image: "https://images.unsplash.com/photo-1584132604675-bc23eba8b2b9?w=500&h=350&fit=crop",
        description: "Lujoso resort en las montañas suizas con vistas panorámicas. Perfecto para actividades de invierno y senderismo.",
        cityDescription: "Zúrich es una ciudad suiza moderna y próspera rodeada de montañas y lagos. Disfruta de compras de lujo, galerías de arte y la gastronomía suiza. Las montañas cercanas ofrecen esquí en invierno y senderismo espectacular en verano.",
        roomType: "Chalet Deluxe",
        roomCapacity: "2-4 Personas",
        roomSize: "60m²",
        shortRoomDescription: "Chalet de lujo con chimenea, sauna privada, vistas a las montañas y terraza con vista al Valle Alpino.",
        galleryImages: [
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1540932239986-310128078ceb?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1469023100023-5e22e7f78b66?w=800&h=500&fit=crop"
        ]
    },
    {lat: 52.5200,
        lng: 13.4050,
        
        id: 10,
        name: "Hotel German Castle",
        location: "Berlín, Alemania",
        country: "Alemania",
        price: 210,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1564540570841-fc12d4ae4674?w=500&h=350&fit=crop",
        description: "Hotel ubicado en un antiguo castillo alemán convertido en resort. Experiencia histórica y lujosa a la vez.",
        cityDescription: "Berlín es una capital cosmopolita con una historia profunda. Visita el Muro de Berlín, la Puerta de Brandeburgo y los museos del Isla de los Museos. La escena de arte y música contemporánea es vibrante y diversa.",
        roomType: "Habitación de Castillo",
        roomCapacity: "2-3 Personas",
        roomSize: "38m²",
        shortRoomDescription: "Habitación medieval en torre auténtica con piedra original, cama de hierro forjado y vistas a los jardines del castillo.",
        galleryImages: [
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1585399126290-05f47d76feef?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1540932239986-310128078ceb?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=500&fit=crop"
        ],
        lat: 48.2082,
        lng: 16.3738
    },
    {
        id: 11,
        name: "Hotel Vienna Classic",
        location: "Viena, Austria",
        country: "Austria",
        price: 270,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=350&fit=crop",
        description: "Elegante hotel clásico en el centro histórico de Viena. Experiencia de la grandeza imperial austro-húngara.",
        cityDescription: "Viena es la capital imperial de Austria, conocida por su arquitectura magnífica y su vida cultural refinada. Visita el Palacio de Schönbrunn, la Catedral de San Esteban y pasea por el hermoso Danubio. La música clásica es parte vital de la identidad de Viena.",
        roomType: "Suite Clásica",
        roomCapacity: "2-3 Personas",
        roomSize: "46m²",
        shortRoomDescription: "Suite clásica con decoración imperial, muebles de época, baño de mármol blanco y vistas a la ciudad histórica.",
        galleryImages: [
            "https://images.unsplash.com/photo-1585399126290-05f47d76feef?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop"
        ],
        lat: 50.0755,
        lng: 14.4378,
    },
    {
        id: 12,
        name: "Hotel Prague Romance",
        location: "Praga, República Checa",
        country: "República Checa",
        price: 180,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&h=350&fit=crop",
        description: "Romántico hotel con vistas al Castillo de Praga. Ubicado en el corazón medieval de la ciudad.",
        cityDescription: "Praga es una ciudad de cuento de hadas con sus torres góticas y puentes históricos. El Castillo de Praga y la Torre de Reloj Astronómico son icónicos. Pasea por el Barrio Judío, explora los café tradicionales y disfruta de la arquitectura medieval bien preservada.",
        roomType: "Habitación Romántica",
        roomCapacity: "2 Personas",
        roomSize: "36m²",
        shortRoomDescription: "Habitación romántica con cama dosel, vistas al Castillo de Praga, baño de lujo y servicio de pareja especial.",
        galleryImages: [
            "https://images.unsplash.com/photo-1555909695-6c93f41f3f44?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=500&fit=crop"
        ]
    }
];

// ========================
// HOTELS PAGE FUNCTIONS
// ========================

function displayHotels(hotelesAMostrar = hotelsData) {
    const hotelsGrid = document.getElementById('hotelsGrid');
    
    if (!hotelsGrid) return;
    
    hotelsGrid.innerHTML = '';
    
    hotelesAMostrar.forEach(hotel => {
        const hotelCard = document.createElement('div');
        hotelCard.className = 'hotel-card';
        hotelCard.innerHTML = `
            <img src="${hotel.image}" alt="${hotel.name}" class="hotel-card-image">
            <div class="hotel-card-content">
                <div class="hotel-card-name">${hotel.name}</div>
                <div class="hotel-card-location">📍 ${hotel.location}</div>
                <div class="hotel-card-rating">⭐ ${hotel.rating} (4.9 promedio)</div>
                <div class="hotel-card-price">$${hotel.price}/noche</div>
                <button class="hotel-card-btn" onclick="goToHotelDetail(${hotel.id})">Ver Detalles</button>
            </div>
        `;
        hotelsGrid.appendChild(hotelCard);
    });
}

function filterHotels() {
    const searchInput = document.getElementById('searchInput');
    const priceRange = document.getElementById('priceRange');
    const ratingFilter = document.getElementById('ratingFilter');
    
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const maxPrice = parseInt(priceRange.value);
    const minRating = parseFloat(ratingFilter.value);
    
    const filteredHotels = hotelsData.filter(hotel => {
        const matchSearch = 
            hotel.name.toLowerCase().includes(searchTerm) ||
            hotel.location.toLowerCase().includes(searchTerm) ||
            hotel.country.toLowerCase().includes(searchTerm);
        
        const matchPrice = hotel.price <= maxPrice;
        const matchRating = hotel.rating >= minRating;
        
        return matchSearch && matchPrice && matchRating;
    });
    
    displayHotels(filteredHotels);
}

function updatePriceFilter() {
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    
    priceValue.textContent = priceRange.value;
    filterHotels();
}

function goToHotelDetail(hotelId) {
    sessionStorage.setItem('selectedHotelId', hotelId);
    window.location.href = 'hotel-detail.html';
}

// ========================
// HOTEL DETAIL PAGE
// ========================

function loadHotelDetail() {
    const hotelId = sessionStorage.getItem('selectedHotelId');
    if (!hotelId) return;
    
    const hotel = hotelsData.find(h => h.id == hotelId);
    if (!hotel) return;
    
    document.getElementById('hotelName').textContent = hotel.name;
    document.getElementById('hotelRating').textContent = `⭐⭐⭐⭐⭐ ${hotel.rating}`;
    document.getElementById('hotelLocation').textContent = `📍 ${hotel.location}`;
    document.getElementById('cityText').textContent = hotel.cityDescription;
    document.getElementById('roomBriefText').textContent = hotel.shortRoomDescription;
    document.getElementById('hotelDescription').textContent = hotel.description;
    document.getElementById('roomType').textContent = hotel.roomType;
    document.getElementById('roomCapacity').textContent = hotel.roomCapacity;
    document.getElementById('roomSize').textContent = hotel.roomSize;
    document.getElementById('pricePerNight').textContent = `$${hotel.price}`;
    
    document.getElementById('mainImage').src = hotel.image;
    
    // Cargar galería de imágenes
    const galleryContainer = document.querySelector('.thumbnail-gallery');
    if (galleryContainer && hotel.galleryImages) {
        galleryContainer.innerHTML = '';
        hotel.galleryImages.forEach(imgUrl => {
            const img = document.createElement('img');
            img.src = imgUrl;
            img.alt = hotel.name;
            img.onclick = function() { changeMainImage(this.src); };
            galleryContainer.appendChild(img);
        });
    }
    
    // Cargar mapa
    if (hotel.lat && hotel.lng) {
        const mapIframe = document.getElementById('hotelMap');
        if (mapIframe) {
            const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${getZoomLevel()}!2d${hotel.lng}!3d${hotel.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${encodeURIComponent(hotel.location)}!5e0!3m2!1ses!2ses!4v`;
            mapIframe.src = mapUrl;
        }
    }
}

function getZoomLevel() {
    // Varia el nivel de zoom según la pantalla
    return window.innerWidth < 768 ? '20000' : '30000';
}

function changeMainImage(src) {
    document.getElementById('mainImage').src = src;
}

function reserveHotel() {
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    
    if (!checkIn || !checkOut) {
        alert('Por favor selecciona fechas de entrada y salida');
        return;
    }
    
    alert(`¡Reserva realizada correctamente!\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}`);
    closeBookingModal();
}

// Actualizar cálculo de noches y precio total
document.addEventListener('DOMContentLoaded', function() {
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    
    if (checkInInput && checkOutInput) {
        const updatePrice = () => {
            const checkIn = new Date(checkInInput.value);
            const checkOut = new Date(checkOutInput.value);
            
            if (checkIn && checkOut && checkOut > checkIn) {
                const nights = Math.floor((checkOut - checkIn) / (1000 * 60 * 60 * 24));
                const pricePerNight = parseInt(document.getElementById('pricePerNight').textContent.replace('$', ''));
                const total = nights * pricePerNight;
                
                document.getElementById('nightCount').textContent = nights;
                document.getElementById('totalPrice').textContent = `$${total}`;
            }
        };
        
        checkInInput.addEventListener('change', updatePrice);
        checkOutInput.addEventListener('change', updatePrice);
    }
    
    // Cargar detalles del hotel si estamos en la página de detalles
    if (document.getElementById('hotelName')) {
        loadHotelDetail();
    }
    
    // Mostrar hoteles si estamos en la página de hoteles
    if (document.getElementById('hotelsGrid')) {
        displayHotels();
    }
});

// ========================
// PROFILE PAGE
// ========================

function switchTab(tabName) {
    // Ocultar todos los tabs
    const tabs = document.querySelectorAll('.profile-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Desactivar todos los botones
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Mostrar el tab seleccionado
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Activar el botón seleccionado
    event.target.classList.add('active');
}

function logout() {
    alert('Sesión cerrada');
    window.location.href = '../index.html';
}

function cancelEdit() {
    // Resetear formulario
    const forms = document.querySelectorAll('.profile-form');
    forms.forEach(form => form.reset());
}

// ========================
// FORM EVENTS
// ========================

document.addEventListener('DOMContentLoaded', function() {
// Event listeners para los formularios de autenticación
    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Operación completada correctamente');
            this.reset();
            // Cerrar modales
            if (document.getElementById('loginModal').classList.contains('show')) {
                closeLoginModal();
            }
            if (document.getElementById('registerModal').classList.contains('show')) {
                closeRegisterModal();
            }
        });
    });
    
    // Event listener para el botón de más comentarios
    const moreCommentsBtn = document.querySelector('.btn-more-comments');
    if (moreCommentsBtn) {
        moreCommentsBtn.addEventListener('click', function() {
            alert('Se cargarían más comentarios aquí. En una versión real, se traerían de una base de datos.');
        });
    }
    
    // Event listeners para los formularios de perfil
    const profileForms = document.querySelectorAll('.profile-form');
    profileForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Cambios guardados correctamente');
        });
    });
    
    // Event listeners para formularios de pagos
    const paymentForms = document.querySelectorAll('.payment-form');
    paymentForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Tarjeta agregada correctamente');
            this.reset();
        });
    });
    
    // Event listeners para preferencias
    const preferencesForms = document.querySelectorAll('.preferences-form');
    preferencesForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Preferencias guardadas correctamente');
        });
    });
});

// ========================
// UTILITY FUNCTIONS
// ========================

// Función para formatear fechas
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-ES', options);
}

// Función para validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Función para formatear precio
function formatPrice(price) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}
