const BOOK_KEY_PREFIX = "speedride_";

function logout(){
  window.location = "index.html";
}

function formatCurrency(amount){
  return "₹" + amount.toLocaleString("en-IN");
}

function initDriverDashboard(){
  const root = document.getElementById("driver-root");
  if(!root) return;

  const name = localStorage.getItem(BOOK_KEY_PREFIX + "driver_name") || "Driver";
  const phone = localStorage.getItem(BOOK_KEY_PREFIX + "driver_phone") || "+91 —";
  const email = localStorage.getItem(BOOK_KEY_PREFIX + "driver_email") || "you@speedride.com";
  const vehicle = localStorage.getItem(BOOK_KEY_PREFIX + "driver_vehicle") || "Vehicle not set";

  const totalRides = Number(localStorage.getItem(BOOK_KEY_PREFIX + "driver_total_rides") || "128");
  const totalEarnings = Number(localStorage.getItem(BOOK_KEY_PREFIX + "driver_total_earnings") || "38500");
  const todayEarnings = Number(localStorage.getItem(BOOK_KEY_PREFIX + "driver_today_earnings") || "1200");

  const rewardSteps = Math.floor(totalEarnings / 10000);
  const toNextReward = 10000 - (totalEarnings % 10000 || 10000);

  // Fill profile
  ["driverNameChip","driverNameHeading","driverProfileName"].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = name;
  });
  const vehicleChip = document.getElementById("driverVehicleChip");
  if(vehicleChip) vehicleChip.textContent = "Vehicle • " + vehicle;

  const profileVehicle = document.getElementById("driverProfileVehicle");
  if(profileVehicle) profileVehicle.textContent = vehicle;

  const profilePhone = document.getElementById("driverProfilePhone");
  if(profilePhone) profilePhone.textContent = phone;

  const profileEmail = document.getElementById("driverProfileEmail");
  if(profileEmail) profileEmail.textContent = email;

  // Stats
  const totalRidesEl = document.getElementById("driverTotalRides");
  if(totalRidesEl) totalRidesEl.textContent = totalRides.toString();

  const totalEarningsEl = document.getElementById("driverTotalEarnings");
  if(totalEarningsEl) totalEarningsEl.textContent = formatCurrency(totalEarnings);

  const todayEl = document.getElementById("driverTodayEarnings");
  if(todayEl) todayEl.textContent = formatCurrency(todayEarnings);

  const rewardEl = document.getElementById("driverRewardProgress");
  if(rewardEl){
    if(rewardSteps === 0){
      rewardEl.textContent = "Earn " + formatCurrency(toNextReward) + " more to unlock your first double-earning day.";
    }else{
      rewardEl.textContent =
        "You have unlocked " + rewardSteps + " double-earning day" + (rewardSteps>1?"s":"") +
        ". Earn " + formatCurrency(toNextReward) + " more for the next one.";
    }
  }

  // Leaderboard
  const leaderboardData = [
    { name:"Rahul", amount:45000 },
    { name:"Aman", amount:42000 },
    { name:"Rakesh", amount:39000 },
    { name:name, amount: totalEarnings }
  ].sort((a,b)=>b.amount - a.amount);

  const list = document.getElementById("driverLeaderboardList");
  if(list){
    list.innerHTML = "";
    leaderboardData.forEach((row, index)=>{
      const li = document.createElement("li");
      li.className = "leaderboard-item";
      const rank = document.createElement("span");
      rank.className = "leaderboard-rank";
      rank.textContent = "#" + (index+1);

      const nameSpan = document.createElement("span");
      nameSpan.className = "leaderboard-name";
      nameSpan.textContent = row.name;

      const amountSpan = document.createElement("span");
      amountSpan.className = "leaderboard-amount";
      amountSpan.textContent = formatCurrency(row.amount);

      li.appendChild(rank);
      li.appendChild(nameSpan);
      li.appendChild(amountSpan);

      if(index === 0){
        const badge = document.createElement("span");
        badge.className = "leaderboard-badge";
        badge.textContent = "Top earner";
        li.appendChild(badge);
      }

      list.appendChild(li);
    });
  }

  // Simulated current ride (stored so that completing affects stats)
  const ridePickup = localStorage.getItem(BOOK_KEY_PREFIX+"driver_current_pickup") || "Indiranagar, 100 ft road";
  const rideDestination = localStorage.getItem(BOOK_KEY_PREFIX+"driver_current_destination") || "MG Road Metro Station";
  const rideDistance = localStorage.getItem(BOOK_KEY_PREFIX+"driver_current_distance") || "7.4 km";
  const rideFare = Number(localStorage.getItem(BOOK_KEY_PREFIX+"driver_current_fare") || "185");

  const pickupEl = document.getElementById("ridePickup");
  const destEl = document.getElementById("rideDestination");
  const distEl = document.getElementById("rideDistance");
  const fareEl = document.getElementById("rideFare");

  if(pickupEl) pickupEl.textContent = ridePickup;
  if(destEl) destEl.textContent = rideDestination;
  if(distEl) distEl.textContent = rideDistance;
  if(fareEl) fareEl.textContent = formatCurrency(rideFare);
}

function completeSimulatedRide(){
  let totalRides = Number(localStorage.getItem(BOOK_KEY_PREFIX + "driver_total_rides") || "128");
  let totalEarnings = Number(localStorage.getItem(BOOK_KEY_PREFIX + "driver_total_earnings") || "38500");
  let todayEarnings = Number(localStorage.getItem(BOOK_KEY_PREFIX + "driver_today_earnings") || "1200");
  const fare = Number(localStorage.getItem(BOOK_KEY_PREFIX+"driver_current_fare") || "185");

  totalRides += 1;
  totalEarnings += fare;
  todayEarnings += fare;

  localStorage.setItem(BOOK_KEY_PREFIX + "driver_total_rides", String(totalRides));
  localStorage.setItem(BOOK_KEY_PREFIX + "driver_total_earnings", String(totalEarnings));
  localStorage.setItem(BOOK_KEY_PREFIX + "driver_today_earnings", String(todayEarnings));

  alert("Ride completed! Stats updated.");
  initDriverDashboard();
}

function initRiderDashboard(){
  const root = document.getElementById("rider-root");
  if(!root) return;

  const name = localStorage.getItem(BOOK_KEY_PREFIX + "rider_name") || "Rider";
  ["riderNameChip","riderNameHeading"].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = name;
  });

  // Stats initialisation
  let totalRides = Number(localStorage.getItem(BOOK_KEY_PREFIX + "rider_total_rides") || "3");
  let totalSpent = Number(localStorage.getItem(BOOK_KEY_PREFIX + "rider_total_spent") || "345");
  let coupons = Math.floor(totalSpent / 2000);

  const totalRidesEl = document.getElementById("riderTotalRides");
  const totalSpentEl = document.getElementById("riderTotalSpent");
  const couponsEl = document.getElementById("riderCoupons");

  if(totalRidesEl) totalRidesEl.textContent = totalRides.toString();
  if(totalSpentEl) totalSpentEl.textContent = formatCurrency(totalSpent);
  if(couponsEl) couponsEl.textContent = coupons.toString();

  // Derived stats to better use space in stats card
  const avgFareEl = document.getElementById("riderAvgFare");
  const topVehicleEl = document.getElementById("riderTopVehicle");
  const monthRidesEl = document.getElementById("riderMonthRides");

  if(avgFareEl){
    const avg = totalRides > 0 ? Math.round(totalSpent / totalRides) : 0;
    avgFareEl.textContent = formatCurrency(avg);
  }

  // Very lightweight “favourite vehicle” based on current saved vehicle,
  // falls back to Bike if nothing is stored
  if(topVehicleEl){
    const lastVehicle = localStorage.getItem(BOOK_KEY_PREFIX+"rider_current_vehicle") || "Bike";
    topVehicleEl.textContent = lastVehicle;
  }

  // Simple month rides approximation: in this demo we just cap at total rides
  if(monthRidesEl){
    const approxMonthRides = Math.min(totalRides, Math.max(0, totalRides - 1));
    monthRidesEl.textContent = approxMonthRides.toString();
  }

  const rewardEl = document.getElementById("riderRewardProgress");
  if(rewardEl){
    const toNext = 2000 - (totalSpent % 2000 || 2000);
    if(coupons === 0){
      rewardEl.textContent = "Spend " + formatCurrency(toNext) + " more to unlock your first free ride coupon.";
    }else{
      rewardEl.textContent =
        "You have " + coupons + " free ride coupon" + (coupons>1?"s":"") +
        ". Spend " + formatCurrency(toNext) + " more to earn another.";
    }
  }

  // History
  const historyRaw = localStorage.getItem(BOOK_KEY_PREFIX+"rider_history");
  let history = [];
  if(historyRaw){
    try{ history = JSON.parse(historyRaw); }catch(e){}
  }
  if(!Array.isArray(history) || history.length === 0){
    history = [
      { label:"Ride 1 – City commute", amount:120 },
      { label:"Ride 2 – Office run", amount:85 },
      { label:"Ride 3 – Evening outing", amount:140 }
    ];
  }
  const historyList = document.getElementById("riderHistoryList");
  if(historyList){
    historyList.innerHTML = "";
    history.forEach(item=>{
      const li = document.createElement("li");
      li.className = "history-item";
      const left = document.createElement("span");
      left.textContent = item.label;
      const right = document.createElement("span");
      right.textContent = formatCurrency(item.amount);
      li.appendChild(left);
      li.appendChild(right);
      historyList.appendChild(li);
    });
  }

  // Leaderboard
  const leaderboardData = [
    { name:"Akash", amount:5000 },
    { name:"Ravi", amount:4500 },
    { name:"Neha", amount:4200 },
    { name:name, amount: totalSpent }
  ].sort((a,b)=>b.amount - a.amount);

  const list = document.getElementById("riderLeaderboardList");
  if(list){
    list.innerHTML = "";
    leaderboardData.forEach((row,index)=>{
      const li = document.createElement("li");
      li.className = "leaderboard-item";
      const rank = document.createElement("span");
      rank.className = "leaderboard-rank";
      rank.textContent = "#" + (index+1);

      const nameSpan = document.createElement("span");
      nameSpan.className = "leaderboard-name";
      nameSpan.textContent = row.name;

      const amountSpan = document.createElement("span");
      amountSpan.className = "leaderboard-amount";
      amountSpan.textContent = formatCurrency(row.amount);

      li.appendChild(rank);
      li.appendChild(nameSpan);
      li.appendChild(amountSpan);

      if(index === 0){
        const badge = document.createElement("span");
        badge.className = "leaderboard-badge";
        badge.textContent = "Top spender";
        li.appendChild(badge);
      }

      list.appendChild(li);
    });
  }

  // Restore any active ride
  const pickup = localStorage.getItem(BOOK_KEY_PREFIX+"rider_current_pickup");
  const destination = localStorage.getItem(BOOK_KEY_PREFIX+"rider_current_destination");
  const fare = Number(localStorage.getItem(BOOK_KEY_PREFIX+"rider_current_fare") || "0");
  const vehicle = localStorage.getItem(BOOK_KEY_PREFIX+"rider_current_vehicle") || "Bike";

  if(pickup && destination && fare > 0){
    updateRideUI({ pickup, destination, fare, vehicle });
  }
}

function estimateFare(pickup, destination, vehicle){
  if(!pickup || !destination) return 0;
  // Very simple fake fare calculation
  let base = 50;
  if(vehicle === "Auto") base = 70;
  if(vehicle === "Car") base = 110;
  const randomDistanceMultiplier = 1 + Math.random()*2.5;
  return Math.round(base * randomDistanceMultiplier);
}

function bookRide(){
  const pickupInput = document.getElementById("pickup");
  const destinationInput = document.getElementById("destination");
  const vehicleSelect = document.getElementById("vehicleType");
  if(!pickupInput || !destinationInput || !vehicleSelect) return;

  const pickup = pickupInput.value.trim();
  const destination = destinationInput.value.trim();
  const vehicle = vehicleSelect.value;

  if(!pickup || !destination){
    alert("Please enter both pickup and destination.");
    return;
  }

  const fare = estimateFare(pickup,destination,vehicle);
  const fareLabel = document.getElementById("fareEstimate");
  if(fareLabel) fareLabel.textContent = formatCurrency(fare);

  // Persist current ride
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_current_pickup",pickup);
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_current_destination",destination);
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_current_vehicle",vehicle);
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_current_fare",String(fare));

  updateRideUI({ pickup, destination, fare, vehicle });

  // Update stats immediately as if ride is confirmed
  let totalRides = Number(localStorage.getItem(BOOK_KEY_PREFIX + "rider_total_rides") || "3");
  let totalSpent = Number(localStorage.getItem(BOOK_KEY_PREFIX + "rider_total_spent") || "345");
  totalRides += 1;
  totalSpent += fare;
  localStorage.setItem(BOOK_KEY_PREFIX + "rider_total_rides", String(totalRides));
  localStorage.setItem(BOOK_KEY_PREFIX + "rider_total_spent", String(totalSpent));

  // Update history
  const historyRaw = localStorage.getItem(BOOK_KEY_PREFIX+"rider_history");
  let history = [];
  if(historyRaw){
    try{ history = JSON.parse(historyRaw); }catch(e){}
  }
  if(!Array.isArray(history)) history = [];
  history.unshift({
    label: "Ride " + (history.length + 1) + " – " + pickup + " → " + destination,
    amount: fare
  });
  localStorage.setItem(BOOK_KEY_PREFIX+"rider_history",JSON.stringify(history));

  alert("Ride booked! Driver is on the way.");
  initRiderDashboard();
}

function updateRideUI({ pickup, destination, fare, vehicle }){
  const noText = document.getElementById("noActiveRideText");
  const info = document.getElementById("activeRideInfo");
  if(noText) noText.style.display = "none";
  if(info) info.style.display = "block";

  const pickupLabel = document.getElementById("ridePickupLabel");
  const destLabel = document.getElementById("rideDestinationLabel");
  const fareEl = document.getElementById("fareEstimate");
  if(pickupLabel) pickupLabel.textContent = pickup;
  if(destLabel) destLabel.textContent = destination;
  if(fareEl) fareEl.textContent = formatCurrency(fare);

  const vehicleEl = document.getElementById("rideVehicleNumber");
  if(vehicleEl) vehicleEl.textContent = "KA 01 AB 1234 • " + vehicle;

  const etaEl = document.getElementById("rideETA");
  if(etaEl) etaEl.textContent = (3 + Math.floor(Math.random()*5)) + " min";
}

function cancelRide(){
  localStorage.removeItem(BOOK_KEY_PREFIX+"rider_current_pickup");
  localStorage.removeItem(BOOK_KEY_PREFIX+"rider_current_destination");
  localStorage.removeItem(BOOK_KEY_PREFIX+"rider_current_vehicle");
  localStorage.removeItem(BOOK_KEY_PREFIX+"rider_current_fare");

  const noText = document.getElementById("noActiveRideText");
  const info = document.getElementById("activeRideInfo");
  if(noText) noText.style.display = "block";
  if(info) info.style.display = "none";

  const fareEl = document.getElementById("fareEstimate");
  if(fareEl) fareEl.textContent = "₹0";
}

function driverSafetyTips(){
  alert(
    "Driver safety tips (simulated):\n\n" +
    "• Always verify rider name and destination before starting.\n" +
    "• End the trip from a safe, well‑lit place.\n" +
    "• Use the in-app SOS and share trip option if you ever feel unsafe."
  );
}

function driverQuickShare(){
  alert("Live trip link copied (simulated). In a real app this would let you share your live ride status with trusted contacts.");
}

function riderSafetyTips(){
  alert(
    "Rider safety tips (simulated):\n\n" +
    "• Check the driver photo and vehicle number before boarding.\n" +
    "• Sit in the back seat and always wear a seatbelt or helmet.\n" +
    "• Use in-app SOS and share-trip features if you ever feel uncomfortable."
  );
}

function riderQuickShare(){
  alert("Trip status shared (simulated). In a real app this would send your live ride link to selected contacts.");
}

document.addEventListener("DOMContentLoaded",()=>{
  initDriverDashboard();
  initRiderDashboard();
});