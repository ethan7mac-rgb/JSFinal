// your code here
window.onload = function(){
    document.querySelector("#grid").addEventListener('click', SquareClick);
}
function SquareClick(e){
    e.target.classList.add("selected");
    let temp = e.target;
    let ul = temp.querySelector("ul");
    let arrOfLi = Array.from(ul.querySelectorAll("li"));
    let rank = arrOfLi[3].innerHTML;
    let name = arrOfLi[1].innerHTML;
    console.log(rank, name);
    let rankTable = document.querySelector("#rankingTable");
    let tr = rankTable.querySelectorAll("tr");
    for(let i = 0; i < tr.length; i++){
        if(i === Number(rank)){
            let td = tr[i].querySelectorAll("td");
            td[1].innerHTML = name;
        }
    }
}