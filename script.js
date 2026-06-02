function showTab(tabId) {

    // esconder todos
    const tabs = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.style.display = 'none';
    });

    // mostrar el seleccionado
    document.getElementById(tabId).style.display = 'block';
}


// mostrar voluntariado al cargar
window.onload = function() {

    showTab('voluntariado');

};