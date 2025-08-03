

function showFullAlbum(i) {
    showOverlay();
    whichArrDescs(i);
    whichArrImgs(i);
    whichCurrImgTitle(i);
    contentOverlay(i, index);
}


function showOverlay() {
    document.getElementById('content_overlay').classList.remove('dNone');
}


function contentOverlay(i, index) {
    let contOverlay = document.getElementById('content_overlay');
    contOverlay.innerHTML = '';
    contOverlay.innerHTML += getOverlayTemp();

    currentAlbum(i);
    currentFullAlbum(index);
}


function getOverlayTemp() {
    return `
        <div class="contentOverlay">
            <div class="dialog" onclick="doNotCloseOverlay(event)">
                <div class="close" onclick="closeDialog()">
                    <img class="iconClose" src="./assets/icons/close_black_50.png" alt="Close">
                </div>
                <div class="contentFullAlbum">
                    <div id="curr_album" class="currAlbum"></div>
                    <hr>
                    <div id="curr_full_album" class="currFullAlbum"></div>            
                </div>    
            </div>
        </div>
    `;
}


function closeOverlay() {
    document.getElementById('content_overlay').classList.add('dNone');
}


function doNotCloseOverlay(event) {
    event.stopPropagation();
}


function closeDialog() {
    document.getElementById('content_overlay').classList.add('dNone');
}


function currentAlbum(i) {
    let currentAlbum = document.getElementById('curr_album');
    currentAlbum.innerHTML = '';
    currentAlbum.innerHTML += getCurrAlbumTemp(i);
}


function getCurrAlbumTemp(i) {
    return `
        <img class="imgCoverDialog" src="./assets/imgs/${coverPhotosDialog[i]}" alt="${coverPhotoNames[i]}">
        <div class="spaceBar"></div>
        <h2>${albumTitles[i]}</h2>
        <div class="spaceBar"></div>  
    `;
}


function whichArrDescs(i) {
    if (i == 0) {
        currentArrDescs = descsChess;
        return currentArrDescs;
    }
    else if (i == 1) {
        currentArrDescs = descsHootch;
        return currentArrDescs;    
    }    
    else if (i == 2) {
        currentArrDescs = descsFlowers;
        return currentArrDescs;        
    }
    else if (i == 3) {
        currentArrDescs = descsLandscapes;
        return currentArrDescs;        
    }
    else if (i == 4) {
        currentArrDescs = descsLeatherWorks;
        return currentArrDescs;
    }
    else if (i == 5) {
        currentArrDescs = descsPastelDrawings;
        return currentArrDescs;        
    } else {
        return currentArrDescs;
    }
}


function whichArrImgs(i) {
    if (i == 0) {
        currentArrImgs = imgsChess;
        return currentArrImgs;
    }
    else if (i == 1) {
        currentArrImgs = imgsHootch;
        return currentArrImgs;
    }
    else if (i == 2) {
        currentArrImgs = imgsFlowers;
        return currentArrImgs;
    }
    else if (i == 3) {
        currentArrImgs = imgsLandscapes;
        return currentArrImgs;
    }
    else if (i == 4) {
        currentArrImgs = imgsLeatherWorks;
        return currentArrImgs;
    }
    else if (i == 5) {
        currentArrImgs = imgsPastelDrawings;
        return currentArrImgs;
    } else {
        return currentArrImgs;
    }
}


function whichCurrImgTitle(i) {
    if (i == 0) {
        currentImgTitle = coverPhotoNames[0];
        return currentImgTitle;
    }
    else if (i == 1) {
        currentImgTitle = coverPhotoNames[1];
        return currentImgTitle;
    }
    else if (i == 2) {
        currentImgTitle = coverPhotoNames[2];
        return currentImgTitle;
    }
    else if (i == 3) {
        currentImgTitle = coverPhotoNames[3];
        return currentImgTitle;
    }
    else if (i == 4) {
        currentImgTitle = coverPhotoNames[4];
        return currentImgTitle;
    }
    else if (i == 5) {
        currentImgTitle = coverPhotoNames[5];
        return currentImgTitle;
    } else {
        return currentImgTitle;
    }
}


function currentFullAlbum(index) {
    let currFullAlbum = document.getElementById('curr_full_album');
    currFullAlbum.innerHTML = '';

    if (index < currentArrDescs.length) {
        index++;
        currFullAlbum.innerHTML += getCurrFullAlbumTemp(index);
        return index;
    }     
}


function getCurrFullAlbumTemp(index) {
    return `
        <h4>${currentArrDescs[index]}</h4>
        <img class="imgCurrPhoto" src="./assets/imgs/${currentArrImgs[index]}" alt="${currentImgTitle}">
        <div class="moveCounter">
            <img class="iconArrow" src="./assets/icons/arrowWToLeft_full_black.png" alt="Arrow left" onclick="moveToLeft(${index})">
            <div id="counter_display" class="counterDisplay">
                <p>${index+1}</p>
                <p>/</p>
                <p>${currentArrDescs.length}</p>
            </div>
            <img class="iconArrow" src="./assets/icons/arrowWToRight_full_black.png" alt="Arrow left" onclick="moveToRight(${index})">
        </div>    
    `;
}


function moveToLeft(index) {
    let moveAlbumToLeft = document.getElementById('curr_full_album');
    
    if (index < 1) {
        index = currentArrDescs.length;
        index--;
        moveAlbumToLeft.innerHTML = getCurrFullAlbumTemp(index);
        return index;
    }
    if (index > 0) {
        for (let iMove = currentArrDescs.length; iMove > 0; iMove--) {
            moveAlbumToLeft.innerHTML = '';
            index--;
            moveAlbumToLeft.innerHTML = getMoveToRightTemp(index);
            return index;
        }
    }  
}


function getMoveToLeftTemp(index) {
    return `
        <h4>${currentArrDescs[index]}</h4>
        <img class="imgCurrPhoto" src="./assets/imgs/${currentArrImgs[index]}" alt="${currentImgTitle}">
        <div class="moveCounter">
            <img class="iconArrow" src="./assets/icons/arrowWToLeft_full_black.png" alt="Arrow left" onclick="moveToLeft(${index})">
            <div id="counter_display" class="counterDisplay">
                <p class="txtCounter">${index+1}</p>
                <p class="txtCounter">/</p>
                <p class="txtCounter">${currentArrDescs.length}</p>
            </div>
            <img class="iconArrow" src="./assets/icons/arrowWToRight_full_black.png" alt="Arrow left" onclick="moveToRight(${index})">
        </div>    
    `;
}


function moveToRight(index) {
    let moveAlbumToRight = document.getElementById('curr_full_album');
    
    if (index > currentArrDescs.length-2) {
        index = -1;
        index++;
        moveAlbumToRight.innerHTML = getCurrFullAlbumTemp(index);
        return index;
    }
    if (index < currentArrDescs.length) {
        for (let iMove = 0; iMove < currentArrDescs.length; iMove++) {
            moveAlbumToRight.innerHTML = '';
            index++;
            moveAlbumToRight.innerHTML += getMoveToRightTemp(index);
            return index;
        }
    }  
}


function getMoveToRightTemp(index) {
    return `
        <h4>${currentArrDescs[index]}</h4>
        <img class="imgCurrPhoto" src="./assets/imgs/${currentArrImgs[index]}" alt="${currentImgTitle}">
        <div class="moveCounter">
            <img class="iconArrow" src="./assets/icons/arrowWToLeft_full_black.png" alt="Arrow left" onclick="moveToLeft(${index})">
            <div id="counter_display" class="counterDisplay">
                <p class="txtCounter">${index+1}</p>
                <p class="txtCounter">/</p>
                <p class="txtCounter">${currentArrDescs.length}</p>
            </div>
            <img class="iconArrow" src="./assets/icons/arrowWToRight_full_black.png" alt="Arrow left" onclick="moveToRight(${index})">
        </div>    
    `;
}