// // console.log(indexedDB)

// let openRequest = indexedDB.open("CollegeDB",3);
// // console.log(openRequest);

// // put operation data ko update krne k lie mainly use hota h

// // baaki saare operations onsuccess event me hi karte hain
// openRequest.onsuccess = (e) => {
//     console.log("Database opened successfully"); 
//     let db = openRequest.result;
//     let transaction = db.transaction("students", "readwrite");
//     let store = transaction.objectStore("students");
//     let request = store.put({ id: 1, name: "STK", age: 22 });
//     request.onsuccess = (e) => {
//         console.log(e.target.result); // prints the key of the added record
//     };
//     request.onerror = (e) => {
//         console.error("Error adding record:", e.target.error);
//     };
// }


// // jb bhi version change hoti hai to onupgradeneeded event trigger hota hai ek br hi run hota h
// openRequest.onupgradeneeded =(e) => {
//     console.log("onupgradeneeded event triggered");
//     let db = openRequest.result;
//     if (!db.objectStoreNames.contains("students")) {
//         let request = db.createObjectStore("students", { keyPath: "id" });
//         request.createIndex("name", "name", { unique: false });
//         request.createIndex("age", "age", { unique: false });
//         console.log("Object store 'students' created.");
//     }
// }

  // let currentUser = null;
  // let currentCount = 0;
  // let idb = null;
  // let dbReady = false;

  // // ✅ IndexedDB Setup
  // const request = indexedDB.open("LoginCounterDB", 1);
  // request.onupgradeneeded = e => {
  //   idb = e.target.result;
  //   if (!idb.objectStoreNames.contains("users")) {
  //     idb.createObjectStore("users", { keyPath: "username" });
  //   }
  //   console.log("✅ IndexedDB: Object store created.");
  // };
  // request.onsuccess = e => {
  //   idb = e.target.result;
  //   dbReady = true;
  //   console.log("✅ IndexedDB opened successfully.");
  // };
  // request.onerror = () => console.error("❌ IndexedDB failed to open");

  // // ✅ Login (Any user can log in)
  // function login() {
  //   const uname = document.getElementById("username").value.trim();
  //   const pass = document.getElementById("password").value.trim();

  //   if (uname === "" || pass === "") 
  //   {
  //     alert("Please enter both username and password!");
  //     return;
  //   }

  //   currentUser = uname;

  //   let storedCount = parseInt(localStorage.getItem("loginCount_" + uname));
  //   if (!isNaN(storedCount)) {
  //     currentCount = storedCount + 1;
  //     saveCount();
  //     showDashboard();
  //   } else {
  //     // ✅ If not found, load from IndexedDB
  //     loadFromIndexedDB(uname, count => {
  //       currentCount = (count || 0) + 1;
  //       saveCount();
  //       showDashboard();
  //     });
  //   }
  // }

  // // ✅ Load Count from IndexedDB
  // function loadFromIndexedDB(username, callback) {
  //   if (!dbReady) {
  //     console.warn("IndexedDB not ready, retrying...");
  //     return setTimeout(() => loadFromIndexedDB(username, callback), 200);
  //   }
  //   const tx = idb.transaction("users", "readonly");
  //   const store = tx.objectStore("users");
  //   const req = store.get(username);
  //   req.onsuccess = () => {
  //     console.log("📥 Loaded from IndexedDB:", req.result);
  //     callback(req.result ? req.result.count : 0);
  //   };
  //   req.onerror = () => {
  //     console.error("❌ Error loading from IndexedDB");
  //     callback(0);
  //   };
  // }

  // // ✅ Save Count (to LocalStorage + IndexedDB)
  // function saveCount() {
  //   if (!currentUser) return;

  //   // Save in LocalStorage
  //   localStorage.setItem("loginCount_" + currentUser, currentCount);
  //   console.log(`💾 Saved to localStorage: ${currentUser} = ${currentCount}`);

  //   // Save in IndexedDB
  //   if (!dbReady) {
  //     console.warn("IndexedDB not ready, retrying save...");
  //     return setTimeout(saveCount, 200);
  //   }
  //   const tx = idb.transaction("users", "readwrite");
  //   const store = tx.objectStore("users");
  //   const req = store.put({ username: currentUser, count: currentCount });
  //   req.onsuccess = () => console.log("✅ IndexedDB updated:", currentUser, currentCount);
  //   req.onerror = e => console.error("❌ IndexedDB save error:", e.target.error);
  // }

  // // ✅ Show Dashboard
  // function showDashboard() {
  //   document.getElementById("displayUser").innerText = currentUser;
  //   document.getElementById("loginCount").innerText = currentCount;
  //   document.getElementById("loginContainer").style.display = "none";
  //   document.getElementById("dashboard").style.display = "block";
  // }

  // // ✅ Increment/Decrement Count
  // function updateCount(delta) {
  //   currentCount += delta;
  //   if (currentCount < 0) currentCount = 0;
  //   document.getElementById("loginCount").innerText = currentCount;
  //   saveCount();
  // }

  // // ✅ Logout
  // function logout() {
  //   currentUser = null;
  //   currentCount = 0;
  //   document.getElementById("dashboard").style.display = "none";
  //   document.getElementById("loginContainer").style.display = "block";
  // }

  // // ✅ Debug Storage (Logs all data)
  // function debugStorage() {
  //   console.log("🔍 localStorage Data:", { ...localStorage });
  //   if (dbReady) {
  //     const tx = idb.transaction("users", "readonly");
  //     const store = tx.objectStore("users");
  //     const req = store.getAll();
  //     req.onsuccess = () => console.log("🔍 IndexedDB Data:", req.result);
  //   } else {
  //     console.warn("IndexedDB not ready for debug.");
  //   }
  // }