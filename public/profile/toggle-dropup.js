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