
const API_URL = "http://localhost:3030/api/artifacts";

const form = document.getElementById("artifactForm");

// READ - Get all artifacts
function getArtifacts() {

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch artifacts");
            }
            return response.json();
        })
        .then(data => {

            const table = document.getElementById("artifactTable");

            table.innerHTML = "";

            data.forEach(artifact => {

                const row = `
                    <tr>
                        <td>${artifact.artifactId}</td>
                        <td>${artifact.artifactName}</td>
                        <td>${artifact.artifactCode}</td>
                        <td>${artifact.historicalPeriod}</td>
                        <td>${artifact.originCountry}</td>
                        <td>${artifact.artifactCategory}</td>
                        <td>${artifact.acquisitionDate}</td>
                        <td>${artifact.estimatedValue}</td>

                        <td>
                            <button class="edit-btn"
                                onclick="editArtifact(${artifact.artifactId})">
                                Edit
                            </button>

                            <button class="delete-btn"
                                onclick="deleteArtifact(${artifact.artifactId})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;

                table.innerHTML += row;
            });

            if (data.length === 0) {
                table.innerHTML =
                    `<tr><td colspan="9">No artifacts found</td></tr>`;
            }

        })
        .catch(error => {
            alert("Error: " + error.message);
        });
}


// CREATE AND UPDATE
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("artifactId").value;

    const artifact = {

        artifactName: document.getElementById("artifactName").value,

        artifactCode: document.getElementById("artifactCode").value,

        historicalPeriod: document.getElementById("historicalPeriod").value,

        originCountry: document.getElementById("originCountry").value,

        artifactCategory: document.getElementById("artifactCategory").value,

        acquisitionDate: document.getElementById("acquisitionDate").value,

        estimatedValue: parseFloat(
            document.getElementById("estimatedValue").value
        )
    };

    let url = API_URL;
    let method = "POST";

    // UPDATE
    if (id !== "") {
        url = API_URL + "/" + id;
        method = "PUT";
    }

    fetch(url, {

        method: method,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(artifact)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        return response.json();

    })

    .then(data => {

        if (id === "") {
            alert("Artifact added successfully!");
        } else {
            alert("Artifact updated successfully!");
        }

        resetForm();

        getArtifacts();

    })

    .catch(error => {
        alert("Error: " + error.message);
    });

});


// EDIT - Get single artifact
function editArtifact(id) {

    fetch(API_URL + "/" + id)

    .then(response => {
        if (!response.ok) {
            throw new Error("Artifact not found");
        }
        return response.json();
    })

    .then(artifact => {

        document.getElementById("artifactId").value = artifact.artifactId;

        document.getElementById("artifactName").value = artifact.artifactName;

        document.getElementById("artifactCode").value = artifact.artifactCode;

        document.getElementById("historicalPeriod").value = artifact.historicalPeriod;

        document.getElementById("originCountry").value = artifact.originCountry;

        document.getElementById("artifactCategory").value = artifact.artifactCategory;

        document.getElementById("acquisitionDate").value = artifact.acquisitionDate;

        document.getElementById("estimatedValue").value = artifact.estimatedValue;

        document.getElementById("formTitle").innerText = "Update Artifact";

        document.getElementById("submitBtn").innerText = "Update Artifact";

        window.scrollTo(0, 0);

    })

    .catch(error => {
        alert("Error: " + error.message);
    });

}


// DELETE
function deleteArtifact(id) {

    if (confirm("Are you sure you want to delete this artifact?")) {

        fetch(API_URL + "/" + id, {

            method: "DELETE"

        })

        .then(response => {

            if (!response.ok) {
                throw new Error("Delete failed");
            }

            alert("Artifact deleted successfully!");

            getArtifacts();

        })

        .catch(error => {
            alert("Error: " + error.message);
        });

    }

}


// CLEAR FORM
function resetForm() {

    form.reset();

    document.getElementById("artifactId").value = "";

    document.getElementById("formTitle").innerText = "Add New Artifact";

    document.getElementById("submitBtn").innerText = "Add Artifact";

}


// Load artifacts when page opens
getArtifacts();
