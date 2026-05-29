var starName;               // Name of the host star
var starMass;               // Mass of the host star (corresponds w/ the y-intercept); defaults to Solar Masses
var planetNames = [];       // The names of each of the planets for use when hovering
var orbitalTimes = [];      // The time it takes for each planet to make a full orbit; defaults to Earth years
var orbitalDistances = [];  // The distance a planet is from its star, basically the same as the semi-major axis or radius; defaults to AU
var planetMasses = [];      // The mass of each planet (if known) for use when hovering; defaults to Jupiter Masses
var timesSquaredLog = [];   // The log of the time squared for use in plotting P^2
var distancesCubedLog = []; // The log of the distance cubed for use in plotting a^3
var K = 1;                  // Proportionality constant; 1 when using AU, years, and Solar Masses

// TODO: Respond to hovering over and clicking on the row
var tableRows = document.querySelector("tbody");
tableRows.addEventListener("dblclick", (event) => {
    let parent = event.target.parentNode;
    let star = parent.firstChild.innerHTML;
    createDataSet(star);
});

var searchBar = document.getElementById("search-bar");
searchBar.addEventListener("submit", (event) => {
    event.preventDefault();
})

// Upon loading the page initially or when a new star is selected, updates the graph
async function createDataSet(star = "55 Cnc") {   // Defaults to showing data for 55 Cancri at the start
    // Loads the data for use
    await getData(star);
    // Uses the retrieved data to compute the points for the graph
    computeKeplersThird();
    // Creates the graph on the site
    displayGraph();
    // Displays the table of stars on the site
    await generateTable();
}

// Gets the relevant data for a given star
async function getData(star) {
    const res = await fetch('/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            dataFields: ['pl_name', 'hostname', 'pl_orbper', 'pl_orbsmax', 'pl_bmassj', 'st_mass'],
            column: 'hostname',
            operator: '=',
            value: star
        })
    });
    const data = await res.json();
    
    planetNames = [];
    orbitalTimes = [];
    orbitalDistances = [];
    planetMasses = [];
    starName = "";
    starMass = null;

    // Put the data from each row into the arrays
    data.planets.forEach((planet) => {
        if (planet.pl_orbper != null && planet.pl_orbsmax != null) {
            planetNames.push(planet.pl_name);
            orbitalTimes.push(planet.pl_orbper / 365);
            orbitalDistances.push(planet.pl_orbsmax);
            planetMasses.push(planet.pl_bmassj);
        }
    });
    if (orbitalDistances.length != 0 && orbitalTimes.length != 0) {
        starName = data.planets[0].hostname;
        starMass = data.planets[0].st_mass;
    }
}

// Computes the log of P^2 and a^3 for Kepler's Third Law
function computeKeplersThird() {
    // Creating empty arrays with a defined length from Stack Overflow: https://stackoverflow.com/questions/4852017/how-to-initialize-an-arrays-length-in-javascript
    timesSquaredLog = new Array(planetNames.length);
    distancesCubedLog = new Array(planetNames.length);
    for (let i = 0; i < planetNames.length; i++) {
        // Logarithms from MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log10
        timesSquaredLog[i] = Math.log10(Math.pow(orbitalTimes[i], 2));
        distancesCubedLog[i] = Math.log10(K * Math.pow(orbitalDistances[i], 3));
    }
}

// Creating a graph using Plotly.js: https://plotly.com/javascript/
function displayGraph() {
    let hoverText = new Array(planetNames.length);
    for (let i = 0; i < planetNames.length; i++) {
        hoverText[i] = "<br>" + planetNames[i] + "<br>P: " + orbitalTimes[i] + " yrs<br>a: " + orbitalDistances[i] + " AU<br>M: " + planetMasses[i] + " Mᴊ";
    }

    let starData = {
        x : timesSquaredLog,
        y : distancesCubedLog,
        hoverinfo : 'none',
        mode : 'markers',
        line : {
            color : '#000000'
        }
    };

    let bestFitLine = {
        x : [-7, 4],
        y : [-7 + Math.log10(starMass), 4 + Math.log10(starMass)],
        line : {
            dash : 'dot',
            width : 4
        },
        hoverinfo : 'none',
        mode : 'lines'
    };

    let data = [bestFitLine, starData];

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
                text : "P²"
            },
            tickvals : [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4],
            ticktext : ["10⁻⁷", "10⁻⁶", "10⁻⁵", "10⁻⁴", "10⁻³", "10⁻²", "10⁻¹", "10⁰",
                        "10¹", "10²", "10³", "10⁴"],
            zeroline : false
        },
        yaxis : {
            title : {
                text : "a³"
            },
            tickvals : [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4],
            ticktext : ["10⁻⁷", "10⁻⁶", "10⁻⁵", "10⁻⁴", "10⁻³", "10⁻²", "10⁻¹", "10⁰",
                        "10¹", "10²", "10³", "10⁴"],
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

// TODO: TO BE IMPLEMENTED AT A LATER DATE WITH THE DATABASE
// Converts from MS, yrs, AU, and MJ to the given units and recomputes the proportionality constant
function convertToUnits(starMassUnits, orbitalTimeUnits, orbitalDistanceUnits, planetMassUnits) {
    K = 1;
}

// Query the database for all the values and create a selectable table
async function generateTable() {
    // Query the database for all 4701 stars (as of 04/27/26)
    const res = await fetch('/table', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            dataFields: ['hostname', 'sy_pnum', 'st_mass']
        })
    });
    const data = await res.json();

    // Create the selectable table
    let starTable = ``;
    data.stars.forEach(star => {
        starTable += `<tr>`;
        starTable += `<td>` + star.hostname + `</td>`;
        starTable += `<td>` + star.sy_pnum + `</td>`;
        starTable += `<td>` + star.st_mass + `</td>`;
        starTable += `</tr>`;
    });
    
    tableRows.innerHTML = starTable;
    document.getElementById("star-table-body").innerHTML = starTable;

    // TODO: put star mass/name in id="data-display"
}

// Table filtering from W3Schools: https://www.w3schools.com/howto/howto_js_filter_table.asp
function filterTable() {
    let tableRows = document.getElementById("star-table-body").querySelectorAll("tr");
    let input = searchBar.querySelector("input");
    let filter = input.value.toLowerCase();

    for (let i = 0; i < tableRows.length; i++) {
        starText = tableRows[i].querySelector("td").innerHTML;
        if (starText.toLowerCase().indexOf(filter) > -1) {
            tableRows[i].style.display = "";
        } else {
            tableRows[i].style.display = "none";
        }
    }
}