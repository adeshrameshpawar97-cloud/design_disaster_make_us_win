// Entry book interactions and simple front-end "auth"

const BOOK_KEY_PREFIX = "speedride_";

function $(id){
  return document.getElementById(id);
}

function resetForms(){
  ["driverEmail","driverPass","dname","dphone","demail","dpass","dvehicle",
   "riderEmail","riderPass","rname","rphone","remail","rpass"].forEach(id=>{
    const el = $(id);
    if(el) el.value = "";
  });
}

function showSection(sectionIdsToShow = [], sectionIdsToHide = []){
  sectionIdsToShow.forEach(id=>{
    const el = $(id);
    if(el){
      el.classList.remove("hidden");
    }
  });
  sectionIdsToHide.forEach(id=>{
    const el = $(id);
    if(el){
      el.classList.add("hidden");
    }
  });
}

function openDriver(){
  const book = $("book");
  if(book){
    book.classList.add("driver-open");
    book.classList.remove("rider-open");
  }
  showSection(
    ["driverLogin"],
    ["driverLanding","driverSignup","riderLanding","riderLogin","riderSignup"]
  );
}

function openRider(){
  const book = $("book");
  if(book){
    book.classList.add("rider-open");
    book.classList.remove("driver-open");
  }
  showSection(
    ["riderLogin"],
    ["riderLanding","riderSignup","driverLanding","driverLogin","driverSignup"]
  );
}

function backToBook(){
  const book = $("book");
  if(book){
    book.classList.remove("driver-open","rider-open");
  }
  showSection(
    ["driverLanding","riderLanding"],
    ["driverLogin","driverSignup","riderLogin","riderSignup"]
  );
  resetForms();
}

function showDriverSignup(){
  const book = $("book");
  if(book){
    // Re-open the right page to show full book again
    book.classList.remove("driver-open","rider-open");
  }
  showSection(
    ["driverSignup","driverLanding"],
    ["driverLogin","riderLanding","riderLogin","riderSignup"]
  );
}

function showDriverLogin(){
  const book = $("book");
  if(book){
    book.classList.remove("driver-open","rider-open");
  }
  showSection(
    ["driverLogin","driverLanding"],
    ["driverSignup","riderLanding","riderLogin","riderSignup"]
  );
}

function driverRegister(){
  const name = $("dname")?.value.trim();
  const phone = $("dphone")?.value.trim();
  const email = $("demail")?.value.trim();
  const pass = $("dpass")?.value.trim();
  const vehicle = $("dvehicle")?.value.trim();

  if(!name || !phone || !email || !pass || !vehicle){
    alert("Please fill all driver signup fields.");
    return;
  }

  localStorage.setItem(BOOK_KEY_PREFIX+"driver_name",name);
  localStorage.setItem(BOOK_KEY_PREFIX+"driver_phone",phone);
  localStorage.setItem(BOOK_KEY_PREFIX+"driver_email",email);
  localStorage.setItem(BOOK_KEY_PREFIX+"driver_pass",pass);
  localStorage.setItem(BOOK_KEY_PREFIX+"driver_vehicle",vehicle);

  alert("Driver registered! You can login now.");
  showDriverLogin();
}

function showRiderSignup(){
  const book = $("book");
  if(book){
    book.classList.remove("driver-open","rider-open");
  }
  showSection(
    ["riderSignup","riderLanding"],
    ["riderLogin","driverLanding","driverLogin","driverSignup"]
  );
}

function showRiderLogin(){
  const book = $("book");
  if(book){
    book.classList.remove("driver-open","rider-open");
  }
  showSection(
    ["riderLogin","riderLanding"],
    ["riderSignup","driverLanding","driverLogin","driverSignup"]
  );
}

function riderRegister(){
  const name = $("rname")?.value.trim();
  const phone = $("rphone")?.value.trim();
  const email = $("remail")?.value.trim();
  const pass = $("rpass")?.value.trim();

  if(!name || !phone || !email || !pass){
    alert("Please fill all rider signup fields.");
    return;
  }

  localStorage.setItem(BOOK_KEY_PREFIX+"rider_name",name);
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_phone",phone);
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_email",email);
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_pass",pass);

  // Initialise basic rider stats for dashboard
  if(!localStorage.getItem(BOOK_KEY_PREFIX+"rider_total_rides")){
    localStorage.setItem(BOOK_KEY_PREFIX+"rider_total_rides","3");
    localStorage.setItem(BOOK_KEY_PREFIX+"rider_total_spent","345");
    const history = [
      {label:"Ride 1", amount:120},
      {label:"Ride 2", amount:85},
      {label:"Ride 3", amount:140}
    ];
    localStorage.setItem(BOOK_KEY_PREFIX+"rider_history",JSON.stringify(history));
  }

  alert("Rider registered! You can login now.");
  showRiderLogin();
}

function driverLogin(){
  const email = $("driverEmail")?.value.trim();
  const pass = $("driverPass")?.value.trim();

  const storedEmail = localStorage.getItem(BOOK_KEY_PREFIX+"driver_email");
  const storedPass = localStorage.getItem(BOOK_KEY_PREFIX+"driver_pass");

  if(email && pass && email===storedEmail && pass===storedPass){
    window.location = "driver-dashboard.html";
  } else {
    alert("Invalid driver credentials. Please check your email and password.");
  }
}

function riderLogin(){
  const email = $("riderEmail")?.value.trim();
  const pass = $("riderPass")?.value.trim();

  const storedEmail = localStorage.getItem(BOOK_KEY_PREFIX+"rider_email");
  const storedPass = localStorage.getItem(BOOK_KEY_PREFIX+"rider_pass");

  if(email && pass && email===storedEmail && pass===storedPass){
    window.location = "rider-dashboard.html";
  } else {
    alert("Invalid rider credentials. Please check your email and password.");
  }
}