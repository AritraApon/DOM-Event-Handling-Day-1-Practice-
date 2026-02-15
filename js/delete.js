// delete button disable to able when i write delete into input area .
// removeAttribute
// setAttribute

document.getElementById('input_dlt').addEventListener('keyup',
    function(event){
        const text = event.target.value ;
        const deleteBtn = document.getElementById('btn_dlt')

       if( text === "delete"){
              deleteBtn.removeAttribute('disabled')
       }
       else{
        deleteBtn.setAttribute('disabled', true )
       }
    }
)