function Create_Game() {
    document.getElementById("Main").style.display = "none";
    document.getElementById("Create_Page").style.display = "block";
}

function Confirm() {
    var Data = [
        {
            cat: document.getElementById('C1').value.trim(),
            words: [
                document.getElementById('C1W1').value.trim(),
                document.getElementById('C1W2').value.trim(),
                document.getElementById('C1W3').value.trim(),
                document.getElementById('C1W4').value.trim(),
            ]
        },
        {
            cat: document.getElementById('C2').value.trim(),
            words: [
                document.getElementById('C2W1').value.trim(),
                document.getElementById('C2W2').value.trim(),
                document.getElementById('C2W3').value.trim(),
                document.getElementById('C2W4').value.trim(),
            ]
        },
        {
            cat: document.getElementById('C3').value.trim(),
            words: [
                document.getElementById('C3W1').value.trim(),
                document.getElementById('C3W2').value.trim(),
                document.getElementById('C3W3').value.trim(),
                document.getElementById('C3W4').value.trim(),
            ]
        },
        {
            cat: document.getElementById('C4').value.trim(),
            words: [
                document.getElementById('C4W1').value.trim(),
                document.getElementById('C4W2').value.trim(),
                document.getElementById('C4W3').value.trim(),
                document.getElementById('C4W4').value.trim(),
            ]
        }
    ];

    var stringData = JSON.stringify(Data);
    var encodedData = btoa(unescape(encodeURIComponent(stringData)));
    var shareableLink = window.location.origin + window.location.pathname + '?game=' + encodedData;

    navigator.clipboard.writeText(shareableLink);
    document.getElementById('link').style.display = 'flex';

    Load_Game();
}

// GLOBAL VARIABLES
var PData = [];
var sel = 0;
var selectedElms = [];
var lives = 4;
var solvedCategoriesCount = 0;

function Load_Game() {
    var urlParams = new URLSearchParams(window.location.search);
    var gameToken = urlParams.get('game');

    if (!gameToken) {
        console.log("No custom game found in the link.");
        return; 
    }

    var rawTextData = decodeURIComponent(escape(atob(gameToken)));
    PData = JSON.parse(rawTextData);

    var flatWordsList = [];
    PData.forEach(function(group) {
        group.words.forEach(function(word) {
            flatWordsList.push(word.toUpperCase()); 
        });
    });

    for (var i = flatWordsList.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = flatWordsList[i];
        flatWordsList[i] = flatWordsList[j];
        flatWordsList[j] = temp;
    }

    for (var k = 0; k < flatWordsList.length; k++) {
        var targetId = 'WC' + (k + 1); 
        document.getElementById(targetId).innerHTML = flatWordsList[k];
    }
}

function Select(element) {
    if (element.classList.contains("correct-match")) return;

    if (element.classList.contains("selected")) {
        element.classList.remove('selected');
        sel--;
    } else {
        if (sel != 4) {
            element.classList.add('selected');
            sel++;
        }
    }
}

function Submit() {
    var selectedElements = document.querySelectorAll('.word-card.selected');

    if (selectedElements.length != 4) {
        showToast("Select 4 Words");
        return;
    }

    selectedElms = [];

    selectedElements.forEach(function(el) {
       
        selectedElms.push(el);
    });

   
    check();
}

function check() {
    
    var userWords = selectedElms.map(function(element) {
        return element.innerHTML.trim().toUpperCase();
    });

    var matchingCategory = null;

   
    for (var i = 0; i < PData.length; i++) {
        var currentCategory = PData[i];
        var upperSourceWords = currentCategory.words.map(function(w) {
            return w.toUpperCase();
        });

        var isMatch = userWords.length === upperSourceWords.length && 
                      userWords.every(function(word) {
                          return upperSourceWords.includes(word);
                      });

        if (isMatch) {
            matchingCategory = currentCategory;
            break;
        }
    }

    if (matchingCategory) {

        showToast("Correct! Category: " + matchingCategory.cat);

        solvedCategoriesCount++;

        selectedElms.forEach(function(element) {
            element.classList.remove('selected');
            element.classList.add('correct-match');
            element.style.pointerEvents = 'none';   
            element.style.order = -5 + solvedCategoriesCount; 
        });

        selectedElms = []; 
        sel = 0; 

        if (solvedCategoriesCount === 4) {

            showToast("Ate and left no crumbs 🔥");
            document.getElementById("Submit").style.display = "none";
        }
    } 
   
    else {
        lives--;

        var livesDisplay = document.getElementById("lives-display");
        if (livesDisplay) {
            var heartsArray = ["", "♥️", "♥️♥️", "♥️♥️♥️", "♥️♥️♥️♥️"];
            livesDisplay.innerHTML = "Lives - " + (lives > 0 ? heartsArray[lives] : "☠️ Game Over ☠️");
        }

        showToast("Wrong combination");

        selectedElms.forEach(function(element) {
            element.classList.remove('selected');
        });
        
        selectedElms = [];
        sel = 0; 

        if (lives <= 0) {
            showToast("Better Luck Next Time");
            document.getElementById("Submit").style.display = "none";
        }

    }
}

function showToast(message) {
    var toast = document.getElementById("toast-notification");
    
    toast.innerHTML = message;
    toast.style.display = "block";
    
    setTimeout(function() {
        toast.classList.add("show");
    }, 10);

    // Slide it back up after 2 seconds
    setTimeout(function() {
        toast.classList.remove("show");
    }, 2000);
}

window.addEventListener('DOMContentLoaded', () => {
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('game')) {
        document.getElementById("Create_Page").style.display = "none";
        document.getElementById("Main").style.display = "block";
        Load_Game(); 
    }

});
