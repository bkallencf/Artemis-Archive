const footer = `
    <div id="notch">
    </div>
    <div id="footer-purpose"> 
        <div id="footer-left-purpose">
            <img src="/images/artemis-logo.png" alt="" class="logo">
        </div>
        <div id="footer-right-purpose">
            <h3>Artemis Archive</h3>
            <p>Explore different visualizations of exoplanet data. Save and export thousands of planetary data graphs to help amplify your research.</p>
        </div>
        
    </div>

    <div id="footer-links">
        <a href="https://www.nasa.gov/" > NASA </a>
        <a href="https://exoplanetarchive.ipac.caltech.edu/" > Exoplanet Archive </a>
        <a href="/info/research.html" > Research</a>
    </div>`;
    
// Make a footer and include this script
document.querySelector("footer").innerHTML = footer;