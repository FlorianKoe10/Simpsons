var files = [
    "apu_5.png",
    "barney_4.png",
    "bart_3.png",
    "charles_2.png",
    "glancy_1.png",
    "grandpa_9.png",
    "hibbert_10.png",
    "homer_8.png",
    "krusty_7.png",
    "marge_6.png"
];

var names = [];
for (var i = 0; i < files.length; i++) {
    var parts = files[i].split("_");
    names[i] = parts[0];
}

var rows = document.querySelectorAll("#rowone,#rowtwo");
for (var j = 0; j < rows.length; j++) {
    if (j === 0) {
        rows[j].style.backgroundColor = "orange";
    } else {
        rows[j].style.backgroundColor = "blue";
    }
}

var imgs = document.querySelectorAll(".place img");
for (var k = 0; k < imgs.length; k++) {
    imgs[k].src = "image/" + files[k];
    imgs[k].title = names[k];
    imgs[k].addEventListener("click", toggleImages);
}

var nameFields = document.querySelectorAll(".place[id]");
for (var m = 0; m < nameFields.length; m++) {
    nameFields[m].textContent = names[m];
}

function toggleImages(event) {
    var images = document.querySelectorAll(".place img");

    var anyHidden = false;
    for (var n = 0; n < images.length; n++) {
        if (images[n].style.display === "none") {
            anyHidden = true;
            break;
        }
    }

    for (var p = 0; p < images.length; p++) {
        if (anyHidden || images[p] === event.currentTarget) {
            images[p].style.display = "";
        } else {
            images[p].style.display = "none";
        }
    }
}
