const home = document.getElementById('home');
const assasins = document.getElementById('assasins');
const languages = document.getElementById('languages');
const banks = document.getElementById('banks');
const farCry = document.getElementById('farCry');
const page404 = document.getElementById('page404');
const button = document.getElementById("button22");

const currentPage = window.location.pathname;

if (currentPage === '/') {
    home.style.display = 'block';
} else if (currentPage === '/assasins') {
    assasins.style.display = 'block';
} else if (currentPage === '/languages') {
    languages.style.display = 'block';
} else if (currentPage === '/banks') {
    banks.style.display = 'block';
} else if (currentPage === '/farcry') {
    farCry.style.display = 'block';
} else if (status === "404") {
    page404.style.display = 'block';
}

button.addEventListener("click", () => {
    try {
        fetch("http://localhost:3000/os")
            .then(response => response.text())
            .then(data => {
                console.log(data);
            }).catch(error => {console.log(`Ошибка: ${error}`)})
    } catch(error) { console.log(`Ошибка: ${error}`)} 
})