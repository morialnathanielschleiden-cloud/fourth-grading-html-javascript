function closeModal() {
    document.getElementById('modal').classList.remove('show');
}

function toggleInfo() {
    const infoPanel = document.getElementById('info-panel');
    infoPanel.classList.toggle('show');
}

document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    document.getElementById('modal').classList.add('show');
    this.reset();
});