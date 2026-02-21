$(function () {

    $("#addCourse").click(function () {
        let courseName = $("#courseInput").val().trim();
        if (courseName !== "") {
            $("#courses ul").append("<li>" + courseName + "</li>");
            $("#courseInput").val("");
        }
    });

    $(document).on("click", "li", function () {
        $(this).toggleClass("selected");
    });

    $("#moveRight").click(function () {
        $("#courses .selected")
            .appendTo("#selectedCourses ul")
            .removeClass("selected");
    });

    $("#moveLeft").click(function () {
        $("#selectedCourses .selected")
            .appendTo("#courses ul")
            .removeClass("selected");
    });

    $(document).on("dblclick", "#courses li", function () {
        $(this).appendTo("#selectedCourses ul").removeClass("selected");
    });

    $(document).on("dblclick", "#selectedCourses li", function () {
        $(this).appendTo("#courses ul").removeClass("selected");
    });

});