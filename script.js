function toggleMenu(){
    document.getElementById("navLinks").classList.toggle("active");
}
function showSkill(skill){
    const skillInfo = document.getElementById("skill-info");

    if(skill == "HTML"){
        skillInfo.innerHTML =
        "<h3>HTML5</h3><p>HTML is used to structure webpages using elements like headings, paragraphs, images, and forms.</p>";
    }
    else if(skill == "CSS"){
        skillInfo.innerHTML =
        "<h3>CSS3</h3><p>CSS is used for styling websites including layouts, colors, animations, and responsiveness.</p>";
    }
    else if(skill == "JavaScript"){
        skillInfo.innerHTML =
        "<h3>Jaavscripts</h3><p>JavaScript adds interactivity and dynamic funcctionality tp websites.</p>";
    }
    else if(skill == "React"){
        skillInfo.innerHTML =
        "<h3>React</h3><p>React is a JavaScript library used to build modern and resuable user interfaces.</p>";
    }
}
const form = document.querySelector(".contact-form");
form.addEventListener("submit",function(e){
    e.preventDefault();
    alert("Message Sent Successfully");
    form.reset();
});