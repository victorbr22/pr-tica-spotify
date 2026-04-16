<script src="script.js"></script>

document.addEventListener('DOMContentLoaded', () => {
    const artistsData = [
    {name: 'Henrique & Juliano', image: './img/artista-henrique-juliano.jpeg' },
    {name: 'Jorge & Mateus', image: './img/artista-jorge-mateus.jpeg' },
    {name: 'Zé Neto & Cristiano', image: './img/artista-ze-neto.jpeg' },
    {name: 'Gusttavo Lima', image: './img/artista-gustavo-lima.jpeg' },
    {name: 'Luan Santana', image: './img/artista-luan-santana.jpeg' },
    {name: 'Matheus & Kauan', image: './img/artista-mateus-kauan.jpeg' }
];

const albumsData = [
    {name: 'White Noise (Sleep & Relaxation Sounds)', artist: 'Sleepy John', image: './img/album-white-noise.jpeg' },
    {name: 'O Céu Explica Tudo (Ao Vivo)', artist: 'Henrique & Julino', image: './img/album-ceu-explica.jpeg' },
    {name: 'Nada como um dia após o outro',  artist: 'Racionais', image: './img/album-vida-loka.jpeg' },
    {name: 'HIT ME HARD AND SOFT', artist: 'Billie Eilish', image: './img/album-hit-me.jpeg' },
    {name: 'CAJU', artist: 'Liniker', image: './img/album-caju.jpeg' },
    {name: 'Escândalo Íntimo', artist: 'Luísa Sonza', image: './img/album-escandalo.jpeg' }
];
    
     const artistsGrid = document.querySelector('.artists-grid')
     const albumsGrid = document.querySelector('.albums-grid')

    
     artistsData.forEach( artists => {
         const artistsCard = document.createElement('div')
         artistsCard.classList.add('artists-card')

         artistsCard.innerHTML = `
                <img src="${artists.image}" alt="imagem do ${artists.name}">
                <h3>${artists.name}</h3>
                <p>artista</p>
            `

            artistsGrid.appendChild(artistsCard)
    })

    albumsData.forEach( albums => { 
         const albumsCard = document.createElement('div')
         albumsCard.classList.add('albums-card')

         albumsCard.innerHTML = `
                <img src="${albums.image}" alt="imagem do ${albums.name}">
                <h3>${albums.name}</h3>
                <p>${albums.artist}</p>
            `

            albumsGrid.appendChild(albumsCard)
    })
})


