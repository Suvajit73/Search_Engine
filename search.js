let users = [
    {
        name: "amisha rathore",
        pic: "https://images.unsplash.com/photo-1666932346794-72e066a5b6bd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGVyc29uJTIwYmxhY2slMjBkcmVzc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
        bio: "silent chaos in a loud world | not for everyone",
    },
    {
        name: "amita rathore",
        pic: "https://images.unsplash.com/photo-1666932346770-b5917a933e55?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBlcnNvbiUyMGJsYWNrJTIwZHJlc3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
        bio: "silent chaos in a loud world | not for everyone",
    },
    {
        name: "Kiara mehta",
        pic: "https://images.unsplash.com/photo-1582851992827-c717833a234d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjIzfHxwZXJzb24lMjBibGFjayUyMGRyZXNzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
        bio: "main character energy | coffe > everyone",
    },
    {
        name: "isha oberoi",
        pic: "https://images.unsplash.com/photo-1601412436009-d964bd02edbc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aHVtYW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
        bio: "walking through dreams in doc martens | late night thinker",
    },
    {
        name: "Ojin oklawa",
        pic: "https://images.unsplash.com/photo-1656587175111-4610404fedd5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjB8fHBlcnNvbiUyMGJsYWNrJTIwZHJlc3MlMjBtYW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
        bio: "too glam to give a damn | filter free soul",
    },


]

function showUser(arr) {
    arr.forEach(function (users) {
        // Create main card div
        const card = document.createElement('div');
        card.classList.add('card');

        // Create image element
        const img = document.createElement('img');
        img.src = users.pic;
        img.alt = 'img not found';
        img.classList.add('bg-img');

        // // Create blurred layer div
        // const blurredLayer = document.createElement('div');
        // blurredLayer.classList.add('blurred-layer');

        // Create content div
        const content = document.createElement('div');
        content.classList.add('content');

        // Create heading
        const heading = document.createElement('h3');
        heading.textContent = users.name;

        // Create paragraph
        const paragraph = document.createElement('p');
        paragraph.textContent = users.bio;

        // Append heading and paragraph to content div
        content.appendChild(heading);
        content.appendChild(paragraph);

        // Append all children to card
        card.appendChild(img);
        // card.appendChild(blurredLayer);
        card.appendChild(content);

        // Finally, append the card to the body (or any container)
        document.querySelector(".cards").appendChild(card);

    });
}

showUser(users)

let inp = document.querySelector(".inp");

inp.addEventListener("input", function () {
    //console.log(inp.value);
    let newUser = users.filter((user) => {
        return user.name.startsWith(inp.value)
    })

    document.querySelector('.cards').innerHTML = '';


    if (newUser.length === 0) {
        const message = document.createElement("h1");
        message.textContent = "No User Found 😔";
        message.style.color = "white";
        message.style.textAlign = "center";
        message.style.marginTop = "20px";
        document.querySelector(".cards").appendChild(message);
    } else {
        showUser(newUser);
    }


    if (inp.value === "") {
        inp.style.borderColor = "red";
    } else {
        inp.style.borderColor = "green";
    }

})