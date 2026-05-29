var planetInclinations = [] // Set of all planetary eccentricities

// Upon loading the page initially updates the graph
async function createDataSet() {
    // Loads the data for use
    await getData();
    // Creates the graph on the site
    displayGraph();
}

// Collects all the eccentricities from the database
async function getData() {
    const res = await fetch('/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            dataFields: ['pl_orbeccen'],
            column: null,
        })
    });
    const data = await res.json();

    data.planets.forEach((planet) => {
        if (planet.pl_orbeccen != null) {
            planetInclinations.push(planet.pl_orbeccen);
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
    for (let i = 0; i <= 20; i++) {
        let count = 0;
        for (; j < planetInclinations.length; j++) {
            if (planetInclinations[j] <= (i + 1) * 0.05) {
                count++;
            } else {
                break;
            }
        }
        // Rounding to 2 decimals from MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed
        hoverText[i] = "<br>Eccentricity: " + (i * 0.05).toFixed(2) + " - " + ((i + 1) * 0.05).toFixed(2) + "<br>Num Planets: " + count;
    }

    let inclinations = {
        x : planetInclinations,
        hoverinfo : 'none',
        type : 'histogram',
        xbins : {
            end : 1,
            size : 0.05,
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
            dtick: 0.05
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