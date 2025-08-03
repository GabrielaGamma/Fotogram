

function contentMain() {
    let contMain = document.getElementById('content_main');
    contMain.innerHTML = '';
    contMain.innerHTML += getMainTemp();

    showAlbums();
    detailsSelectedAlbum(i);
}


function getMainTemp() {
    return `
        <div class="contentMain">
            <div class="titleMain">
                <h1>My personal photo albums</h1>
            </div>
            <div class="myPersonalAlbums">
                <div class="prevMiniAlbums">
                    <div class="prevAlbumTxt">
                        <h3>Preview of all mini albums</h3>
                        <h5 class="blinkingText">Click it and see details</h5>
                    </div>
                    <div class="showMiniAlbums">
                        <div id="mini_albums" class="coverMiniAlbum"></div>
                    </div>
                </div>
                <div class="sepLine">
                    <div class="line"></div>
                </div>
                <div id="selected_album" class="selectedAlbum"></div>
            </div>
        </div>
    `;
}


function showAlbums() {
    let miniAlbums = document.getElementById('mini_albums');
    miniAlbums.innerHTML = '';

    for (let i = 0; i < coverPhotos.length; i++) {
        miniAlbums.innerHTML += getMiniAlbumsTemp(i);
    }
}


function getMiniAlbumsTemp(i) {
    return `
        <a class="linkToJump" href="#jump"><img class="imgCoverPhoto" src="./assets/imgs/${coverPhotos[i]}" alt="${coverPhotoNames[i]}" onclick="detailsSelectedAlbum(${i})"></a>
    `;
}


function detailsSelectedAlbum(i) {
    let selectAlbum = document.getElementById('selected_album');
    selectAlbum.innerHTML = '';
    selectAlbum.innerHTML += getSelectedAlbumTemp(i);
}


function getSelectedAlbumTemp(i) {
    return `
        <div class="selectedAlbumTxt">
            <h3>${albumTitles[i]}</h3>
            <h5 class="blinkingText">Click it and show the full album</h5>
        </div>
        <div id="jump" class="selectedMiniAlbum" onclick="showFullAlbum(${i})">
            <img class="imgSelectedMiniAlbum" src="./assets/imgs/${coverPhotos[i]}" alt="${coverPhotoNames[i]}">
        </div>    
    `;
}