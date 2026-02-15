// updating the input name to click this button

document.getElementById('Update_btn').addEventListener('click' ,
    function(){
        const inputName = document.getElementById('input_Name')
        const name = inputName.value;
        // update name :
        const nameP = document.getElementById('Name');
        nameP.innerHTML = name;
    }
)