function upDate(previewPic){
    console.log("mouseover or focus event triggered");

    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo(){
    console.log("mouseleave or blur event triggered");

    document.getElementById("image").style.backgroundImage = "url('')";
    document.getElementById("image").innerHTML = "Hover over an image below";
}

function addTabFocus(){
    console.log("Page loaded");

    let images = document.querySelectorAll("img");

    for (let i = 0; i < images.length; i++){
        images[i].setAttribute("tabindex","0");
    }
}
