// your code here
window.onload = function(){
    let url = 'menuItems.json';
    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function() {
    if (xhr.readyState === XMLHttpRequest.DONE && xhr.status === 200) {
        BuildCards(xhr.responseText)
    }
    };
    xhr.open("GET", url, true);
    xhr.send();
}
function BuildCards(text){
    let temp = JSON.parse(text);
    let menu = temp.menuItems;
    console.log(menu);
    let html = "";
    for(let i = 0; i < menu.length; i++){
        let temp = menu[i];
        html += '<div class="item">';
        html += "<ul>";
        html += "<li>"+temp.category+"</li>";
        html += "<li>"+temp.name+"</li>";
        html += "<li>"+temp.price+"</li>";
        html += "<li>"+temp.rank+"</li>";
        html += "</ul>";
        html += '</div>'
    }
    console.log(html);
    document.querySelector("#grid").innerHTML = html;
}