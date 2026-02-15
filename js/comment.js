// if i click submit btn then new comment add the all comments area

document.getElementById('comment_submit_btn').addEventListener('click',
    function () {
        // new comment
        const textBox = document.getElementById('text_area');
        const newComment = textBox.value;


        // all comment div
        const submitCmtContainer = document.getElementById('comment_container');

        //   new comment (P) add
        const commentElement = document.createElement('p');
        commentElement.innerText = newComment;

        // append the new comment (P) into the comment_container
        submitCmtContainer.appendChild(commentElement)

        // clean the comment area
         textBox.value = '';


    }
)