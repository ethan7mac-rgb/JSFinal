window.onload = function () {
    document
        .querySelector("#convertButton")
        .addEventListener("click", handleButtonClick);
};

function handleButtonClick() {
    // your code here
    let html = "<table>";
    html +="<th>Rank</th><th>Category</th><th>Name</th><th>Price</th>"

    let grid = document.querySelector("#grid");
    let items = Array.from(grid.querySelectorAll('.item'));
    for(let i = 0; i < items.length; i++){
        let temp = items[i].querySelector("ul");
        arrOfLi = Array.from(temp.querySelectorAll("li"));
        html += "<tr>"
        html += "<td>"+arrOfLi[3].innerHTML+"</td>";
        html += "<td>"+arrOfLi[0].innerHTML+"</td>";
        html += "<td>"+arrOfLi[1].innerHTML+"</td>";
        html += "<td>"+arrOfLi[2].innerHTML+"</td>";
        html += "</tr>"
    }
    

    html+="</table>";

    document.querySelector("#theTable").innerHTML = html;
}
