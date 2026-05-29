var deleteToggle = false        // Toggles whether or not the delete operation is underway

function toggleDropup() {
    document.querySelector(".dropup-content").classList.toggle("show");
}

window.onclick = function(event) {
    if (!event.target.closest('#add-data-button')) {
        var dropup = document.querySelector(".dropup-content");
        if (dropup.classList.contains('show')) {
            dropup.classList.remove('show');
        }
    }
}

async function displayGraphs() {
    let graphs = await loadGraphs();
    // Deleting a graph resets the deletion toggle stuff for some reason, this is just here to make that obvious to the user ig
    const deleteImage = document.getElementById("trash-img");
    deleteImage.style.filter = "brightness(100%)";

    // Dynamic hiding/showing from W3Schools: https://www.w3schools.com/howto/howto_js_toggle_hide_show.asp
    var nullMessage = document.getElementById("null-message");
    if (graphs.length == 0) {
        nullMessage.style.display = "block";
    } else {
        nullMessage.style.display = "none";
    }

    const graphArea = document.getElementById("my-graphs-contents");
    let graphContents = ``;
    graphArea.innerHTML = graphContents;    // Clear the graphArea first
    graphs.forEach(graphType => {
        // Load images and display titles/graphs
        switch(graphType) {
            case "eccentricities":
                graphContents += `<div class="saved-graph">`
                graphContents += `<a href="/data/eccentricities.html">`
                graphContents +=    `<img src="/images/eccentricities.png" alt="" class="my-graphs-img">`
                graphContents +=    `<h2>Eccentricities</h2>`
                graphContents += `</a>`
                graphContents += `</div>`
                break;
            case "habitable":
                graphContents += `<div class="saved-graph">`
                graphContents += `<a href="/data/habitable-zone.html">`
                graphContents +=    `<img src="/images/habitable-zone.png" alt="" class="my-graphs-img">`
                graphContents +=    `<h2>Habitable Zone</h2>`
                graphContents += `</a>`
                graphContents += `</div>`
                break;
            case "hr":
                graphContents += `<div class="saved-graph">`
                graphContents += `<a href="/data/hr-diagram.html">`
                graphContents +=    `<img src="/images/hr-diagram.png" alt="" class="my-graphs-img">`
                graphContents +=    `<h2>HR Diagram</h2>`
                graphContents += `</a>`
                graphContents += `</div>`
                break;
            case "inclinations":
                graphContents += `<div class="saved-graph">`
                graphContents += `<a href="/data/inclinations.html">`
                graphContents +=    `<img src="/images/inclination.png" alt="" class="my-graphs-img">`
                graphContents +=    `<h2>Inclinations</h2>`
                graphContents += `</a>`
                graphContents += `</div>`
                break;
            case "keplers":
                graphContents += `<div class="saved-graph">`
                graphContents += `<a href="/data/keplers-third.html">`
                graphContents +=    `<img src="/images/keplers-third.png" alt="" class="my-graphs-img">`
                graphContents +=    `<h2>Kepler’s Third Law</h2>`
                graphContents += `</a>`
                graphContents += `</div>`
                break;
        }
    });
    graphArea.innerHTML = graphContents;
}

async function loadGraphs() {
    const user = sessionStorage.getItem('user');

    const res = await fetch('/my-graphs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: user })
    })
    const data = await res.json();
    const graphs = data.graphs;
    return graphs;
}

async function toggleDelete() {
    deleteToggle = !deleteToggle;

    // Indicates to the user that the delete function is currently on
    // Brightness modification from W3Schools: https://www.w3schools.com/cssref/func_brightness.php
    const deleteImage = document.getElementById("trash-img");
    if (deleteToggle) {
        deleteImage.style.filter = "brightness(50%)";
    } else {
        deleteImage.style.filter = "brightness(100%)";
    }

    const savedGraphs = document.querySelectorAll(".saved-graph");
    savedGraphs.forEach(savedGraph => {
        savedGraph.addEventListener('click', async function(event) {
            if (deleteToggle) {
                event.preventDefault();
            }
            type = savedGraph.querySelector("h2").innerText;
            await removeGraph(type);
            displayGraphs();
        });
    });
}

async function removeGraph(type) {
    let realType = "";
    switch(type) {
        case "Eccentricities":
            realType = "eccentricities";
            break;
        case "Habitable Zone":
            realType = "habitable";
            break;
        case "HR Diagram":
            realType = "hr";
            break;
        case "Inclinations":
            realType = "inclinations";
            break;
        case "Kepler’s Third Law":
            realType = "keplers";
            break;
    }

    const user = sessionStorage.getItem('user');
    const res = await fetch('/delete-graphs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            user: user,
            type: realType
        })
    })
}