
//   var id = new URLSearchParams(window.location.search).get('id');
  var id = window.location.search.split("=")[1];

  if(id == "electrician"){
    document.getElementById("name").innerText = "John Doe";
    document.getElementById("job").innerText = "Electrician |  ⭐ 4.8 (120 reviews)";
    document.getElementById("price").innerText = "Rs. 1000 se | Exp: 4 yrs";
    document.getElementById("about").innerText = "Wiring aur short circuit ka expert hun.";
    document.getElementById("service1").innerText = "Wiring - Rs. 1000";
    document.getElementById("service2").innerText = "Switch Board - Rs. 800";
    document.getElementById("photo").src = "https://img.magnific.com/free-photo/electrician-man-overalls-works-switchboard-portrait-electrician-overalls_169016-66829.jpg?semt=ais_hybrid&w=740&q=80";
  }
  else if(id == "bills"){
    document.getElementById("name").innerText = "Bilal Ahmed";
    document.getElementById("job").innerText = "Bills & Top-ups | ⭐ 4.7 (95 reviews)";
    document.getElementById("price").innerText = "Rs. 1500 se | Exp: 6 yrs";
    document.getElementById("about").innerText = "Bijli, gas, internet ke bill aur mobile top-up ka kaam karta hun.";
    document.getElementById("service1").innerText = "Bill Payment - Rs. 1500";
    document.getElementById("service2").innerText = "Mobile Top-up - Rs. 500";
    document.getElementById("photo").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr-UBr1KY2KQB_xlOtv8GdXMgoBrngCdGPb1Zs1bZsRw&s=10";
  }
  else if(id == "plumber"){
    // agar plumber hai ya kuch nahi hai to plumber dikhao
    document.getElementById("name").innerText = "Ahmed Khan";
    document.getElementById("job").innerText = "Plumber | ⭐ 4.9 (150 reviews)";
    document.getElementById("price").innerText = "Rs. 800 se | Exp: 5 yrs";
    document.getElementById("about").innerText = "5 saal ka experience hai. Leak, fitting, tank sab kaam karta hun.";
    document.getElementById("service1").innerText = "Leak Repair - Rs. 800";
    document.getElementById("service2").innerText = "Tank Fitting - Rs. 1500";
    document.getElementById("photo").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3wVQJp9y9xNbLNT1iXfkhJwxseobP9Lc5Nn3A5LzIapwx-qVSixxv9Yg&s=10x";
  }






else if(id == "bills"){
  document.getElementById("name").innerText = "Bilal Ahmed";
  document.getElementById("job").innerText = "Bills & Top-ups | ⭐ 4.7 (95 reviews)";
  document.getElementById("price").innerText = "Rs. 1500 se | Exp: 6 yrs";
  document.getElementById("about").innerText = "Bijli, gas, internet ke bill aur mobile top-up ka kaam karta hun.";
  document.getElementById("service1").innerText = "Bill Payment - Rs. 1500";
  document.getElementById("service2").innerText = "Mobile Top-up - Rs. 500";
  document.getElementById("photo").src = "https://media.istockphoto.com/id/1490616219/photo/portrait-of-handsome-young-man.jpg?s=612x612&w=0&k=20&c=09ehr2Z76fj7Ho7j5hXq-G-8lwnmhPC-wRDEJ7FPihw=";
}
else if(id == "tutor"){
  document.getElementById("name").innerText = "Fatima Noor";
  document.getElementById("job").innerText = "Education / Tutor | ⭐ 5.0 (180 reviews)";
  document.getElementById("price").innerText = "Rs. 8000 / month | Exp: 3 yrs";
  document.getElementById("about").innerText = "One-on-one tutoring karti hun, grades improve karti hun.";
  document.getElementById("service1").innerText = "Class 1-5 - Rs. 8000";
  document.getElementById("service2").innerText = "Class 6-10 - Rs. 12000";
  document.getElementById("photo").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVvTagQfURDMpacp2OSEE6ybEMZon0hEBczK-CoDq3-g&s=10";
}
else if(id == "health"){
  document.getElementById("name").innerText = "Ayesha Malik";
  document.getElementById("job").innerText = "Health | ⭐ 4.8 (110 reviews)";
  document.getElementById("price").innerText = "Rs. 2000 se | Exp: 4 yrs";
  document.getElementById("about").innerText = "Health aur beauty care ki expert hun.";
  document.getElementById("service1").innerText = "Health Check - Rs. 2000";
  document.getElementById("service2").innerText = "Full Package - Rs. 8000";
  document.getElementById("photo").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2CsMEk5QE4TGiZjnig8x3DIROrFKcS_A4nuJTnT2zOw&s=10";
}
else {
  document.getElementById("name").innerText = "Usman Ghani";
  document.getElementById("job").innerText = "Home Cleaning | ⭐ 4.6 (70 reviews)";
  document.getElementById("price").innerText = "Rs. 2500 se | Exp: 2 yrs";
  document.getElementById("about").innerText = "Deep cleaning aur home cleaning karta hun.";
  document.getElementById("service1").innerText = "Room Cleaning - Rs. 2500";
  document.getElementById("service2").innerText = "Full Home - Rs. 7000";
  document.getElementById("photo").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9zfzfKGaBIjTUd2PVwAw0IeKmCyj9g4OrOmx5FMpHkw&s=10";
}







// if (localStorage.getItem("theme") === "dark") {
//   document.body.classList.add("dark-mode");
// }

// function toggleTheme() {
//   document.body.classList.toggle("dark-mode");

//   var isDark = document.body.classList.contains("dark-mode");
//   localStorage.setItem("theme", isDark ? "dark" : "light");

//   document.getElementById("themeBtn").innerText = isDark ? "☀️ Light" : "🌙 Dark";
// }


if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

function toggleTheme() {
  let btn = document.getElementById("themeBtn");

  if (document.body.classList.contains("dark-mode")) {

    document.body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
    btn.innerText = "🌙 Dark";

  } else {

    document.body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark"); 
    btn.innerText = "☀️ Light";
  }
}
