class LoginCounter {
  constructor(options = {}) {
    this.container = document.querySelector(options.container || "body");
    this.dbName = options.dbName || "LoginCounterDB";
    this.storeName = "users";
    this.currentUser = null;
    this._count = this.createCount(); // 🔁 closure-based counter
    this.idb = null;
    this.dbReady = false;

    this.initUI();
    this.initDB();
  }

  // 🔁 Closure-based login counter
  createCount() {
    let value = 0;

    return {
      get: () => value,
      set: (newVal) => {
        value = newVal < 0 ? 0 : newVal;
        document.getElementById("loginCount").innerText = value;
        this.saveCount();
      },
      increment: () => {
        value++;
        document.getElementById("loginCount").innerText = value;
        this.saveCount();
      },
      decrement: () => {
        if (value > 0) value--;
        document.getElementById("loginCount").innerText = value;
        this.saveCount();
      }
    };
  }

  initUI() {
    this.container.innerHTML = `
    <!-- ✅ Login Screen -->
    <div id="loginWrapper" class="main-content">
      <div id="loginContainer" class="login-card">
        <h2 style="text-align:center;">Login</h2>
        <label for="username">Username</label>
        <input type="text" id="username" placeholder="Enter Username">
        
        <label for="password">Password</label>
        <input type="password" id="password" placeholder="Enter Password">
        
        <button id="loginBtn">Login</button>
      </div>
    </div>

    <!-- ✅ Dashboard Screen -->
    <div id="dashboardWrapper" style="display:none;">
      <nav class="navbar">
        <div class="nav-left">iprimeservice</div>
        <div class="nav-center"></div>
        <div class="nav-right">
          <button id="logoutBtn">Logout</button>
        </div>
      </nav>

      <div class="main-content">
        <div class="center-content">
          <span class="welcome-text">Welcome, <span id="displayUser"></span>!</span>
          <div class="counter-section">
            <button id="decBtn" class="btn-danger">➖</button>
            <span class="count-display" id="loginCount">0</span>
            <button id="incBtn">➕</button>
          </div>
        </div>
      </div>

      <div class="debug-area">
        <button id="debugBtn">🔍 Debug Storage</button>
      </div>
    </div>
  `;

    document.getElementById("loginBtn").onclick = () => this.login();
    document.getElementById("incBtn").onclick = () => this.updateCount(1);
    document.getElementById("decBtn").onclick = () => this.updateCount(-1);
    document.getElementById("logoutBtn").onclick = () => this.logout();
    document.getElementById("debugBtn").onclick = () => this.debugStorage();
  }

  initDB() {
    const request = indexedDB.open(this.dbName, 1);
    request.onupgradeneeded = e => {
      this.idb = e.target.result;
      if (!this.idb.objectStoreNames.contains(this.storeName)) {
        this.idb.createObjectStore(this.storeName, { keyPath: "username" });
      }
    };
    request.onsuccess = e => {
      this.idb = e.target.result;
      this.dbReady = true;
    };
    request.onerror = () => console.error("❌ IndexedDB failed to open");
  }

  login() {
    const uname = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (!uname || !pass) {
      alert("Enter both username and password!");
      return;
    }

    this.currentUser = uname;

    const storedCount = parseInt(localStorage.getItem("loginCount_" + uname));
    if (!isNaN(storedCount)) {
      this._count.set(storedCount + 1);
      this.showDashboard();
    } else {
      this.loadFromIndexedDB(uname, count => {
        this._count.set((count || 0) + 1);
        this.showDashboard();
      });
    }
  }

  loadFromIndexedDB(username, callback) {
    if (!this.dbReady) {
      return setTimeout(() => this.loadFromIndexedDB(username, callback), 200);
    }
    const tx = this.idb.transaction(this.storeName, "readonly");
    const store = tx.objectStore(this.storeName);
    const req = store.get(username);
    req.onsuccess = () => callback(req.result ? req.result.count : 0);
    req.onerror = () => callback(0);
  }

  saveCount() {
    if (!this.currentUser) return;

    const count = this._count.get();

    localStorage.setItem("loginCount_" + this.currentUser, count);

    if (!this.dbReady) {
      return setTimeout(() => this.saveCount(), 200);
    }

    const tx = this.idb.transaction(this.storeName, "readwrite");
    const store = tx.objectStore(this.storeName);
    store.put({ username: this.currentUser, count: count });
  }

  updateCount(delta) {
    if (delta > 0) {
      this._count.increment();
    } else {
      this._count.decrement();
    }
  }

  showDashboard() {
    document.getElementById("displayUser").innerText = this.currentUser;
    document.getElementById("loginWrapper").style.display = "none";
    document.getElementById("dashboardWrapper").style.display = "block";
  }

  logout() {
    this.currentUser = null;
    this._count.set(0);
    document.getElementById("dashboardWrapper").style.display = "none";
    document.getElementById("loginWrapper").style.display = "flex";
  }

  debugStorage() {
    console.log("🔍 localStorage:", { ...localStorage });
    if (this.dbReady) {
      const tx = this.idb.transaction(this.storeName, "readonly");
      const store = tx.objectStore(this.storeName);
      const req = store.getAll();
      req.onsuccess = () => console.log("🔍 IndexedDB Data:", req.result);
    }
  }
}

window.LoginCounter = LoginCounter;
