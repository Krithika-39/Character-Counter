
        let form = document.getElementById("commentForm");
        let textarea = document.getElementById("message");
        let counter = document.getElementById("count");
        let result = document.getElementById("result");

        textarea.addEventListener("input", function () {

            let length = textarea.value.length;

            counter.innerText = length;

            if (length > 200) {
                alert("You cannot enter more than 200 characters");
            }
        });

        function clearText() {
            textarea.value = "";
            counter.innerText = 0;

        }
        form.addEventListener("submit", function (e) {

            e.preventDefault();   

            if (textarea.value.trim() === "") {
                error.classList.remove("hidden");
                result.classList.add("hidden");
            } else {
                error.classList.add("hidden");
                result.classList.remove("hidden");
            }
        
        });


