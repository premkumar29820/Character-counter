var textArea = document.getElementById("textArea")
        var count = document.getElementById("count")
        var warning = document.getElementById("warning")
        var remaining = document.getElementById("remaining")
        var resetBtn = document.getElementById("reset-btn")
        var maxLength = 200


        textArea.addEventListener("input", function () {
            const currentLength = textArea.value.length
            count.textContent = `${currentLength}/200 characters`

            if (currentLength == maxLength) {
                warning.innerHTML = "You have exceeded the character limit!"
                resetBtn.disabled = false
            }
            else {
                warning.innerHTML = ""
                resetBtn.disabled = true
            }

        })
        var remaining = document.getElementById("remaining");

        textArea.addEventListener("input", function () {

            var currentLength = textArea.value.length

            var remainingCharacters = 200 - currentLength

            remaining.textContent = `Remaining: ${remainingCharacters}`

        })
        resetBtn.addEventListener("click", function () {

            textArea.value = ""

            count.textContent = "0/200 characters"
            remaining.textContent="Remaining: 200"

            warning.textContent = ""

        })
         resetBtn.addEventListener("click", function () {
            alert("Your Character Counter is Reseted") 
        })

