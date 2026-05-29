var starName;               // Name of the host star
var starMass;               // Mass of the host star (corresponds w/ the y-intercept); defaults to Solar Masses
var starLuminosity;         // Luminosity of the star, which is used to determine the habitable zone
var planetNames = [];       // The names of each of the planets for use when hovering
var orbitalTimes = [];      // The time it takes for each planet to make a full orbit; defaults to Earth years
var orbitalDistances = [];  // The distance a planet is from its star, basically the same as the semi-major axis or radius; defaults to AU
var planetMasses = [];      // The mass of each planet (if known) for use when hovering; defaults to Jupiter Masses
var lowerBound;             // Lower bound in which a habitable planet may exist in AU by default
var upperBound;             // Upper bound in which a habitable planet may exist in AU by default
var xPositions = [];
var yPositions = [];
const center = 10;          // Center of the graph from which to generate random distances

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
    // Calculate habitable range
    calculateHabitableBounds();
    // Randomize positions
    randomizePositions();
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
            dataFields: ['pl_name', 'hostname', 'pl_orbper', 'pl_orbsmax', 'pl_bmassj', 'st_mass', 'st_lum'],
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
    starLuminosity = null;

    // Put the data from each row into the arrays
    data.planets.forEach((planet) => {
        if (planet.pl_orbsmax != null) {
            planetNames.push(planet.pl_name);
            orbitalTimes.push(planet.pl_orbper / 365);
            orbitalDistances.push(planet.pl_orbsmax);
            planetMasses.push(planet.pl_bmassj);
        }
    });
    starName = data.planets[0].hostname;
    starMass = data.planets[0].st_mass;
    starLuminosity = Math.pow(10, data.planets[0].st_lum);
}

function calculateHabitableBounds() {
    lowerBound = Math.sqrt(starLuminosity / 1.1);
    upperBound = Math.sqrt(starLuminosity / 0.53);
    console.log("Upper: " + lowerBound);
    console.log("Lower: " + upperBound);
}

function randomizePositions() {
    // Reset all positions first
    xPositions = [];
    yPositions = [];

    // Generate a random angle for each
    for (let i = 0; i < planetNames.length; i++) {
        let angle = Math.random() * 2 * Math.PI;
        // console.log(angle);
        console.log("(" + Math.cos(angle) + ", " + Math.sin(angle) + ")");
        xPositions.push(center + (Math.cos(angle) * orbitalDistances[i] * 10));
        yPositions.push(center + (Math.sin(angle) * orbitalDistances[i] * 10));
        // console.log(planetNames[i]);
        // console.log("(" + xPositions[i] + ", " + yPositions[i] + ")");
    }
}

// Creating a graph using Plotly.js: https://plotly.com/javascript/
function displayGraph() {
    let hoverText = new Array(planetNames.length);
    for (let i = 0; i < planetNames.length; i++) {
        hoverText[i] = "<br>" + planetNames[i] + "<br>P: " + orbitalTimes[i] + " yrs<br>a: " + orbitalDistances[i] + " AU<br>M: " + planetMasses[i] + " Mᴊ";
    }

    let planetLocations = {
        x : xPositions,
        y : yPositions,
        hoverinfo : 'none',
        mode : 'markers',
        line : {
            color : '#000000'
        }
    };

    let data = [planetLocations];

    let layout = {
        title : '',
        margin : {
            t : 20,
            b : 50,
            l : 50,
            r : 20,
        },
        xaxis : {
            title : '',
            tickvals : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
            range : [0, 20],
            zeroline : false,
            visible : false,
        },
        yaxis : {
            title : '',
            tickvals : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
            range : [0, 20],
            scaleanchor : 'x',
            scaleratio : 1,
            zeroline : false,
            visible : false,
        },
        showlegend : false,
        paper_bgcolor: '#B1C3D1',
        plot_bgcolor : '#B1C3D1',
        shapes : [
            {
                type : 'circle',
                xref : 'x',
                yref : 'y',
                x0: center - upperBound,
                y0: center - upperBound,
                x1: center + upperBound,
                y1: center + upperBound,
                opacity : 0.2,
                // fillcolor : 'green',
                line : {
                    color : 'green',
                    width : (upperBound - lowerBound) * 10,
                }
            },
            {
                type : 'circle',
                xref : 'x',
                yref : 'y',
                x0: center - 0.1,
                y0: center - 0.1,
                x1: center + 0.1,
                y1: center + 0.1,
                opacity : 0.5,
                fillcolor : 'red',
                line : {
                    color : 'red',
                }
            }
        ]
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
    plot.on("plotly_hover", function(planetLocations) {
        console.log("hover");
        let infoText = planetLocations.points.map(function(d) {
            return hoverText[d.pointIndex];
        });

        hoverInfo.innerHTML = infoText.join("<br/>");
    })
    .on("plotly_unhover", function(planetLocations) {
        hoverInfo.innerHTML = "";
    });
}

// TODO: TO BE IMPLEMENTED AT A LATER DATE WITH THE DATABASE
// Converts from MS, yrs, AU, and MJ to the given units and recomputes the proportionality constant
function convertToUnits(starMassUnits, orbitalTimeUnits, orbitalDistanceUnits, planetMassUnits) {
    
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