var planetInclinations = [] // Set of all planetary inclinations

// Upon loading the page initially updates the graph
async function createDataSet() {
    // Loads the data for use
    await getData();
    // Creates the graph on the site
    displayGraph();
}

// Collects all the inclinations from the database
async function getData() {
    const res = await fetch('/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            dataFields: ['pl_orbincl'],
            column: null,
        })
    });
    const data = await res.json();

    data.planets.forEach((planet) => {
        if (planet.pl_orbincl != null) {
            planetInclinations.push(planet.pl_orbincl);
        }
    });
}

// Creating a graph using Plotly.js: https://plotly.com/javascript/
function displayGraph() {
    // TODO: find a better way to count frequencies
    planetInclinations.sort((a, b) => {
        return a - b;
    });
    let hoverText = new Array(planetInclinations.length);
    let j = 0;
    for (let i = 0; i <= 18; i++) {
        let count = 0;
        for (; j < planetInclinations.length; j++) {
            if (planetInclinations[j] <= i * 10 + 9) {
                count++;
            } else {
                break;
            }
        }
        hoverText[i] = "<br>Inclination: " + (i * 10) + " - " + ((i + 1) * 10) + "°<br>Num Planets: " + count;
    }

    let inclinations = {
        x : planetInclinations,
        hoverinfo : 'none',
        type : 'histogram',
        xbins : {
            end : 180,
            size : 10,
            start : 0,
        },
        histnorm : 'probability',
    };

    let data = [inclinations];

    let layout = {
        title : '',
        margin : {
            t : 20,
            b : 50,
            l : 50,
            r : 20,
        },
        xaxis: {
            tickmode: 'linear',
            tick0: 0,
            dtick: 10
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
    plot.on("plotly_hover", function(inclinations) {
        console.log("hover");
        let infoText = inclinations.points.map(function(d) {
            return hoverText[d.binNumber];
        });

        hoverInfo.innerHTML = infoText.join("<br/>");
    })
    .on("plotly_unhover", function(starData) {
        hoverInfo.innerHTML = "";
    });
}