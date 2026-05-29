var starNames = [];         // Set of all star names
var starLuminosities = [];  // Set of all star luminosities
var starTemperatures = [];  // Set of all star temperatures
var starMasses = [];        // Set of all star masses; defaults to M☉
var numPlanets = [];        // The number of exoplanets around each star
var logTemperatures = [];   // Log of all the temperatures, used for plotting on the HR-Diagram
var logLuminosities = [];   // Automatically in log(L)


// Upon loading the page initially updates the graph
async function createDataSet() {
    // Loads the data for use
    await getData();
    // Convert temperature to log scale before plotting
    convertToLog();
    // Creates the graph on the site
    displayGraph();
}

// Collects all the eccentricities from the database
async function getData() {
    const res = await fetch('/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            dataFields: ['hostname', 'sy_pnum', 'st_mass', 'st_teff', 'st_lum'],
            column: null,
        })
    });
    const data = await res.json();

    starNames = [];
    logLuminosities = [];
    starTemperatures = [];
    starMasses = [];
    numPlanets = [];

    data.planets.forEach((planet) => {
        if (planet.st_teff != null && planet.st_lum != null) {
            starNames.push(planet.hostname);
            logLuminosities.push(planet.st_lum);
            starTemperatures.push(planet.st_teff);
            starMasses.push(planet.st_mass);
            numPlanets.push(planet.sy_pnum);
        }
    });
}

function convertToLog() {
    logTemperatures = new Array(starNames.length);
    starLuminosities = new Array(starNames.length); // Converts data into actualy luminosities
    for (let i = 0; i < starNames.length; i++) {
        starLuminosities[i] = Math.pow(10, logLuminosities[i]);
        logTemperatures[i] = Math.log10(starTemperatures[i]);
        // Reverse the ordering
        logTemperatures[i] = 5 - logTemperatures[i];
    }
}

// Creating a graph using Plotly.js: https://plotly.com/javascript/
function displayGraph() {
    let hoverText = new Array(starNames.length);
    for (let i = 0; i < starNames.length; i++) {
        hoverText[i] = "<br>" + starNames[i] + "<br>L: " + starLuminosities[i] + " L☉<br>T: " + starTemperatures[i] + " K<br>M: " + starMasses[i] + " M☉<br>Planets: " + numPlanets[i];
    }

    let starData = {
        x : logTemperatures,
        y : logLuminosities,
        hoverinfo : 'none',
        mode : 'markers',
        type : 'scatter',
        line : {
            color : '#000000'
        }
    };

    let data = [starData];

    let layout = {
        title : '',
        margin : {
            t : 20,
            b : 50,
            l : 50,
            r : 20,
        },
        xaxis : {
            title : {
                text : "Temperature (K)"
            },
            tickvals : [0, 1, 2],
            ticktext : ["100,000", "10,000", "1,000"],
            zeroline : false
        },
        yaxis : {
            title : {
                text : "Luminosity (L☉)"
            },
            tickvals : [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6],
            ticktext : ["10⁻⁵", "10⁻⁴", "10⁻³", "10⁻²", "10⁻¹", "10⁰",
                        "10¹", "10²", "10³", "10⁴", "10⁵", "10⁶"],
            zeroline : false
        },
        showlegend : false,
        paper_bgcolor: '#B1C3D1',
        plot_bgcolor : '#B1C3D1',
    };

    let config = {
        modeBarButtonsToRemove : ["select2d", "lasso2d"],
        modeBarButtonsToAdd : [
            // TODO: Add Save feature
        ],
    }

    Plotly.newPlot("graph", data, layout, config);

    plot = document.getElementById("graph");
    hoverInfo = document.getElementById("data-display");
    plot.on("plotly_hover", function(starData) {
        console.log("hover");
        let infoText = starData.points.map(function(d) {
            return hoverText[d.pointIndex];
        });

        hoverInfo.innerHTML = infoText.join("<br/>");
    })
    .on("plotly_unhover", function(starData) {
        hoverInfo.innerHTML = "";
    });
}