const navBar = `
    <nav>
        <div class="nav-flex-container">
            <div class="navleft-flex-container">
                <a href="/index.html">
                    <img src="/images/artemis-logo.png" alt="" class="logo">
                </a>
                <a href="/index.html">
                    <h2 id="nav-h2">Artemis Archive</h2>
                </a>
                <form id="search-form" class="search-input" method="get" />
                <input type="text" placeholder="Search" class="search-input" name="search">
            </div>
        
            <div class="navright-flex-container">   
                    <div class="nav-wrapper">
                        <button id="info-button">Info</button>
                        <div class="nav-dropdown-content" id="info-dropdown-content">
                            <a href="/info/about.html">About</a>
                            <a href="/info/news.html">News</a>
                            <a href="/info/contact.html">Contact</a>
                            <a href="/info/research.html">Research</a>
                        </div>
                    </div>
                    <div class="nav-wrapper">
                        <button id="data-button">Data</button>
                        <div class="nav-dropdown-content" id="data-dropdown-content">
                            <a href="/data/keplers-third.html">Kepler's 3rd</a>
                            <a href="/data/eccentricities.html">Eccentricities</a>
                            <a href="/data/inclinations.html">Inclinations</a>
                            <a href="/data/habitable-zone.html">Habitable Zone</a>
                            <!-- <a href="">Planetary Radii</a> -->
                            <a href="/data/hr-diagram.html">HR Diagram</a>
                        </div>
                    </div>
                    <div class="sign-log-buttons">
                        <button id="log-in-button"><a href="/profile/login.html">Log In</a></button>
                        <button id="sign-up-button"><a href="/profile/create-account.html">Sign Up</a></button>
                    </div>
            </div>
        </div>
    </nav>`;
// Make a div in ur html with the id="nav-bar"
document.getElementById("nav-bar").innerHTML = navBar;
const profileButtons = document.querySelector(".sign-log-buttons");
const user = sessionStorage.getItem('user');
if (user != null) {
    let profileIcon = `<a href="/profile/profile.html"><img src="/images/profile-icon.png" id="profile-icon"></img></a>`
    profileButtons.innerHTML = profileIcon;
}

const infoButton = document.getElementById("info-button");
const infoDropdown = document.getElementById("info-dropdown-content");
const dataButton = document.getElementById("data-button");
const dataDropdown = document.getElementById("data-dropdown-content")
// even listener waiting for the click of the button below 
infoButton.addEventListener("click", dropdown__info_menu_function)
dataButton.addEventListener("click", dropdown__data_menu_function)

function dropdown__info_menu_function() {
    //checking if style.display is "block", if it is, it sets style.display to "none"
    if (infoDropdown.style.display === "block") {
        infoDropdown.style.display = "none";
    // sets the other dropdown to none and sets the current button press dropdown to block
    } else {
        dataDropdown.style.display = "none";
        infoDropdown.style.display ="block";
    }
}

function dropdown__data_menu_function() {
    if (dataDropdown.style.display === "block") {
        dataDropdown.style.display = "none";
    
    } else {
        infoDropdown.style.display = "none";    
        dataDropdown.style.display ="block";
    }
}
