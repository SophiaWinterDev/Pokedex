// #region dialog
function openCardDialog() {
    document.getElementById("cardDialog").showModal();
}

function closeCardDialog() {
    document.getElementById("cardDialog").close();
}

function bubblingPrevention(event) {
    event.stopPropagation();
}
// #endregion