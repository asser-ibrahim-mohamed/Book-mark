
var bookmarkName = document.getElementById("bookmarkName");
var websiteURL = document.getElementById("websiteURL");
var table = document.getElementById("body")
var websites = []
if (localStorage.getItem("favList") != null) {
    websites = (JSON.parse(localStorage.getItem("favList")));
    displaySites();
}
function Clear() {
    bookmarkName.value = null;
    websiteURL.value = null;
}

function dataRow() {
    var name = bookmarkName.value;
    var url = websiteURL.value;

    var { isNameValid, isUrlValid } = validateInputs(name, url);

    if (!isNameValid || !isUrlValid) {
        showModal(); 
        return;
    }
    else {
        var favWeb = {
            name: name,
            url: url
        };

        websites.push(favWeb);
        localStorage.setItem("favList", JSON.stringify(websites));
        Clear();
        displaySites();
    }

}


function displaySites() {
    var cartonna = "";
    for (var i = 0; i < websites.length; i++) {
        cartonna += (` 
                                <tr>
                                    <td>
                                        <p class="input-1">${websites[i].name}</p>
                                    </td>
                                    <td>
                                        <p class="input-2">${websites[i].url}</p>
                                    </td>
                                   <td><a href="${websites[i].url}"><button class="btn btn-success"><i class="fa-regular fa-eye"></i> Visit</button></a></td>
                                    <td><button class="btn btn-danger" onclick="deleteSite(${i})"><i class="fa-solid fa-trash"></i> Delete</button></td>
                                </tr>
                           `)

    }
    table.innerHTML = cartonna
}
function deleteSite(index) {
    websites.splice(index, 1);
    localStorage.setItem("favList", JSON.stringify(websites));
    displaySites();
}

function validateInputs(name, url) {
    if (name === undefined || url === undefined) {
        name = bookmarkName.value;
        url = websiteURL.value;
    }
    var nameRegex = /^.{3,}$/;
    var urlRegex = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)\.(com|net|org)(\/[\w\-.,@?^=%&:/~+#]*)?$/;

    var isNameValid = nameRegex.test(name.trim());
    var isUrlValid = urlRegex.test(url.trim());
    if (isNameValid) {
        bookmarkName.classList.add("is-valid")
        bookmarkName.classList.remove("is-invalid")
    } else {
        bookmarkName.classList.add("is-invalid")
        bookmarkName.classList.remove("is-valid")
    }
    if (isUrlValid) {
        document.getElementById("websiteURL").classList.add("is-valid");
        document.getElementById("websiteURL").classList.remove("is-invalid");
    } else {
        document.getElementById("websiteURL").classList.add("is-invalid");
        document.getElementById("websiteURL").classList.remove("is-valid");
    }
    return {
        isNameValid,
        isUrlValid
    };
}


function showModal() {
    document.getElementById("validationModal").classList.remove("d-none");
}

function hideModal() {
    document.getElementById("validationModal").classList.add("d-none");
}
