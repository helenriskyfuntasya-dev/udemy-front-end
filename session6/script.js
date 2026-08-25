console.log("Best News Ever JavaScript is running!");


console.log("Welcome to Best News Ever!");


var siteName = "Best News Ever!";
var visitorName = "Helen";
var visitorAge = 20;
var articleCount = 3;

console.log(siteName);
console.log(visitorName);
console.log(visitorAge);
console.log(articleCount);


var visitorMessage;

console.log(visitorMessage);

visitorMessage = "Welcome to our website!";

console.log(visitorMessage);

articleCount = 3;

articleCount = articleCount + 1;

console.log(articleCount);


var isLoggedIn = false;
var isPremiumUser = true;

console.log(isLoggedIn);
console.log(isPremiumUser);


console.log(visitorAge > 18);
console.log(articleCount == 4);
console.log(visitorName != "Admin");


if (visitorAge >= 18) {

    console.log("Visitor is an adult.");

} else {

    console.log("Visitor is under 18.");

}


if (isPremiumUser) {

    console.log("Premium user detected.");

} else {

    console.log("Regular user detected.");

}


for (var i = 1; i <= articleCount; i++) {

    console.log("Article number: " + i);

}


function greetUser(name) {

    return "Welcome, " + name + "!";

}

console.log(greetUser(visitorName));


function searchNews(keyword) {

    if (keyword == "") {

        return "Please enter a search keyword.";

    } else {

        return "Searching for: " + keyword;

    }

}


var searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", function () {

    var searchInput = document.getElementById("search-input");

    var keyword = searchInput.value;

    console.log("User searched for: " + keyword);

    var result = searchNews(keyword);

    document.getElementById("search-result").innerHTML = result;

});


document.getElementById("welcome-message").innerHTML =
    greetUser(visitorName);

document.getElementById("article-count").innerHTML =
    "There are " + articleCount + " articles available.";