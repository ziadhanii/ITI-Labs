$(function () {
    var serial = 1;

    $("#addButton").on("click", function () {
        var newsData = $("#newsInput").val();
        var newsType = $("input[name='newsType']:checked").val();

        if (!newsData || !newsType) {
            alert("Select a news type and write news");
            return;
        }

        var row = $("<tr>");
        row.addClass(getNewsColor(newsType));

        row.append($("<td>").text(serial++));
        row.append($("<td>").text(newsData));
        row.append($("<td>").text(newsType));

        $("table tbody").append(row);

        $("#newsInput").val("");
        $("input[name='newsType']").prop("checked", false);
    });

    $("#searchInput").on("keyup", function () {
        var searchTerm = $(this).val().toLowerCase();

        $("table tbody tr").each(function () {
            var rowText = $(this).text().toLowerCase();

            if (rowText.indexOf(searchTerm) !== -1) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });

    function getNewsColor(type) {
        if (type === "sports") {
            return "red";
        } else if (type === "social") {
            return "green";
        } else if (type === "politic") {
            return "blue";
        }
        return "";
    }

});