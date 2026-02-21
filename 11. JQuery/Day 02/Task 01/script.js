$(function () {
    var data = [
        { firstName: "Mohamed", lastName: "X" },
        { firstName: "Khaled", lastName: "Y" },
        { firstName: "Ibraheem", lastName: "Z" },
        { firstName: "AbdAllah", lastName: "ABC" },
        { firstName: "Ziad", lastName: "Hany" },
        { firstName: "Nour", lastName: "Mohammed" },
        { firstName: "Youssef", lastName: "Ali" },
        { firstName: "Omar", lastName: "Hany" },
        { firstName: "Mostafa", lastName: "Zaki" },
    ];

    function render(list) {
        var tbody = $("#table tbody");

        tbody.empty();

        if (list.length === 0) {
            tbody.append("<tr><td colspan='2'>No Results</td></tr>");

            return;
        }

        $.each(list, function (i, item) {
            tbody.append(
                "<tr>" +
                "<td>" +
                item.firstName +
                "</td>" +
                "<td>" +
                item.lastName +
                "</td>" +
                "</tr>",
            );
        });
    }

    function search() {
        var term = $("#searchInput").val().toLowerCase().trim();

        var type = $("input[name='searchType']:checked").val();

        if (term === "") {
            render(data);

            return;
        }

        var result = data.filter(function (item) {
            var first = item.firstName.toLowerCase();

            var last = item.lastName.toLowerCase();

            if (type === "first") return first.includes(term);

            if (type === "last") return last.includes(term);

            return first.includes(term) || last.includes(term);
        });

        render(result);
    }

    $("#searchButton").click(search);

    $("#searchInput").keyup(search);

    $("input[name='searchType']").change(search);

    render(data);
});