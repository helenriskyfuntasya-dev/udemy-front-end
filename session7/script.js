var siteName = "Best News Ever!";
var visitorName = "Helen";
var visitorAge = 20;
var articleCount = 3;

var articles = [
    "Dog kidnapped by other dog",
    "Chocolate is actually good for you",
    "Learn HTML5 NOW!"
];

console.log(articles);
console.log(articles[0]);
console.log(articles.length);

articles.push("JavaScript is awesome!");
console.log(articles);

articles.pop();
console.log(articles);

articles.unshift("Breaking News!");
console.log(articles);

articles.shift();
console.log(articles);

var searchButton = document.getElementById("search-button");
var searchInput = document.getElementById("search-input");
var searchResult = document.getElementById("search-result");

searchButton.addEventListener("click", function () {

    var keyword = searchInput.value;

    if (keyword == "") {

        searchResult.innerHTML = "Please enter a search keyword.";

    } else {

        searchResult.innerHTML = "You searched for: " + keyword;

    }

});

var saveNews = document.getElementById("save-news");

saveNews.addEventListener("click", function () {

    var newsText = document.getElementById("news-text").value;

    document.getElementById("news-output").innerHTML =
        "Your news: " + newsText;

});

function greetUser(name) {

    return "Welcome, " + name + "!";

}

function addNumbers(number1, number2) {

    return number1 + number2;

}

function createMessage(name, age) {

    return name + " is " + age + " years old.";

}

function flexibleFunction() {

    var total = 0;

    for (var i = 0; i < arguments.length; i++) {

        total += arguments[i];

    }

    return total;

}

console.log(greetUser(visitorName));
console.log(addNumbers(10, 20));
console.log(createMessage(visitorName, visitorAge));
console.log(flexibleFunction(10, 20, 30, 40));

function findMissingNumber(numbers) {

    var expected = 0;
    var actual = 0;

    for (var i = 1; i <= numbers.length + 1; i++) {

        expected += i;

    }

    for (var i = 0; i < numbers.length; i++) {

        actual += numbers[i];

    }

    return expected - actual;

}

console.log(findMissingNumber([1, 2, 3, 5]));

class Article {

    constructor(title, category) {

        this.title = title;
        this.category = category;

    }

    getInfo() {

        return this.title + " - " + this.category;

    }

    static websiteName() {

        return "Best News Ever!";

    }

}

class FeaturedArticle extends Article {

    constructor(title, category, featured) {

        super(title, category);
        this.featured = featured;

    }

    getInfo() {

        return super.getInfo() +
            " - Featured: " + this.featured;

    }

}

var article1 = new Article(
    "Dog kidnapped by other dog",
    "Animals"
);

var article2 = new FeaturedArticle(
    "Learn HTML5 NOW!",
    "Technology",
    true
);

console.log(article1.getInfo());
console.log(article2.getInfo());
console.log(Article.websiteName());

document.getElementById("welcome-message").innerHTML =
    greetUser(visitorName);

document.getElementById("article-count").innerHTML =
    "There are " + articles.length + " articles available.";