
function initializeCode() {
    const addNoteButton = document.getElementById("my-button");
    const heading = document.querySelector("h1");

    addNoteButton.addEventListener("click", function () {
        console.log("hello world");
        heading.textContent = "Moi maailma";
    });

  const addDataButton = document.getElementById("add-data");
    const myList = document.getElementById("my-list");
    const myTextarea = document.getElementById("my-textarea");

    addDataButton.addEventListener("click", function () {
        const text = myTextarea.value.trim();
        if (text) { 
            const newItem = document.createElement("li");
            newItem.textContent = text;
            myList.appendChild(newItem);
            myTextarea.value = ""; 
        } else {
            alert("Please, type your text here.");
        }
    });
}

initializeCode();
