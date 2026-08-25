$(document).ready(function () {

    $('.nav-item').click(function (e) {
        e.preventDefault();

        $('.nav-item').removeClass('active');
        $(this).addClass('active');
    });

    $('.sub-item').click(function (e) {
        e.preventDefault();

        $('.sub-item').removeClass('active');
        $(this).addClass('active');
    });

    $('.item-list li').click(function () {
        $('.item-list li').removeClass('selected');
        $(this).addClass('selected');
    });

});