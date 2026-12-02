const teamMembers = [
    { img: "KeanRoutes_Images/Jesse.PNG", name: "Jesse Alves", role: "Team Lead" },
    { img: "KeanRoutes_Images/Ryan.PNG", name: "Ryan Guillen", role: "UI Designer" },
    { img: "KeanRoutes_Images/Bryan.PNG", name: "Bryan Ortega", role: "GPS Developer" },
    { img: "KeanRoutes_Images/Alex.PNG", name: "Alexander Ribau", role: "Data Analyst" },
    { img: "KeanRoutes_Images/Tiff.PNG", name: "Tiffany Choi", role: "Dev & Tester" }
];

const container = document.getElementById("teamContainer");

//Build every card at once (photo size/shape is handled in style.css)
container.innerHTML = teamMembers.map(member => `
    <div class="person_container">
        <img src="${member.img}" alt="${member.name}" loading="lazy">
        <p class="person_name">${member.name}</p>
        <p class="person_role">${member.role}</p>
    </div>
`).join("");