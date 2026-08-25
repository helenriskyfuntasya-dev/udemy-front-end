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
articles.pop();
articles.unshift("Breaking News!");
articles.shift();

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


$(document).ready(function () {

    $("#menu-button").click(function () {

        $("#dropdown-menu").slideToggle();

    });

    $("#dropdown-menu a").click(function (event) {

        event.preventDefault();

        var target = $(this).attr("href");

        $("#dropdown-menu").slideUp();

        $("html, body").animate({
            scrollTop: $(target).offset().top
        }, 500);

    });

    $("#search-button, #save-news").click(function () {

        console.log("Button clicked:", $(this).attr("id"));

    });

    $("article").click(function () {

        $(this).append(
            "<p class='clicked-message'>Article clicked!</p>"
        );

    });

    $("#menu-alert").click(function () {

        alert("Hello from the custom menu!");

    });

    $(document).keydown(function (event) {

        switch (event.which) {

            case 27:
                $("#dropdown-menu").slideUp();
                $("#custom-menu").hide();
                break;

            case 77:
                $("#dropdown-menu").slideToggle();
                break;

        }

    });

    $(document).contextmenu(function (event) {

        event.preventDefault();

        $("#custom-menu")
            .css({
                top: event.pageY,
                left: event.pageX
            })
            .show();

    });

    $(document).click(function (event) {

        if (
            !$(event.target).is("#custom-menu") &&
            !$(event.target).parents("#custom-menu").length
        ) {
            $("#custom-menu").hide();
        }

    });


    $(".news-article").find("h3").first().css(
        "font-size",
        "24px"
    );

    $(".news-article").last().css(
        "border",
        "2px solid #000"
    );


    $("#search-input")
        .focusin(function () {

            $(this).css("background", "#d5ffc2");

        })
        .focusout(function () {

            $(this).css("background", "white");

        });


    $(".news-article").each(function (index) {

        $(this).attr("data-number", index + 1);

        console.log(
            "Article " + (index + 1) + ": " +
            $(this).find("h3").html()
        );

    });


    $(".news-article").each(function () {

        if ($(this).hasClass("news-article")) {

            $(this).addClass("checked");

        }

    });


    $("#search-input").keyup(function () {

        var value = $(this).val();

        $(".news-article").each(function () {

            var title = $(this).find("h3").html();

            if (
                title.toLowerCase().indexOf(
                    value.toLowerCase()
                ) !== -1
            ) {

                $(this).show();

            } else {

                $(this).hide();

            }

        });

    });


    function showMessage(message, callback) {

        console.log(message);

        if (callback) {
            callback();
        }

    }

    showMessage(
        "Session 9 jQuery is working!",
        function () {
            console.log("Callback executed!");
        }
    );


    $(".news-article").css(
        "transition",
        "all 0.3s ease"
    );

    $(".news-article").hover(
        function () {

            $(this).css({
                "transform": "translateY(-5px)",
                "box-shadow": "8px 8px 25px rgba(0,0,0,.4)"
            });

        },
        function () {

            $(this).css({
                "transform": "translateY(0)",
                "box-shadow": "5px 5px 20px -1px rgba(0,0,0,.3)"
            });

        }
    );

});