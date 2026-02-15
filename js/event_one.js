
// ?--------------------------button js--------------------------------------------
// type:1  red Btn can change the overall body background Color
function makeRed(){
    document.body.style.backgroundColor= "red"
}

//type:2  black btn can change the overall body background Color
const bgBlack = document.getElementById('bg_black');
bgBlack.onclick = function black(){
    document.body.style.backgroundColor ="black";
    document.body.style.color ="white"

}

// type 3 change the backgroundColor in this btn click

document.getElementById('bg_green').addEventListener('click', function(){
    document.body.style.backgroundColor ='green'
})

