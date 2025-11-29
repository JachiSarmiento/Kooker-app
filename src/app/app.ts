import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';

// Define the component and its metadata
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Font Awesome is used in template: fa-solid, fa-at, fa-lock, fa-eye, fa-eye-slash, fa-user, fa-magnifying-glass, fa-sliders, fa-arrow-left, fa-house, fa-heart, fa-camera -->

    <!-- Authentication Screen Overlay (Light Theme) -->
    @if (isAuthScreenVisible()) {
      <div 
        class="main-body" 
        [ngClass]="{'hidden-auth': !isAuthScreenVisible()}"
        [style.backgroundColor]="colorBgPrimary">
        
        <div class="form-container" [style.backgroundColor]="colorCardBg">
          <div class="form-header">
             <h1 class="logo">Kooker</h1>
             <p class="tagline" [style.color]="colorTextDim">Your digital kitchen helper.</p>
          </div>
          
          <!-- Form Wrapper handles the sliding transition -->
          <div class="form-wrapper" [ngClass]="{'show-signup': showSignup()}">
            
            <!-- Login Form -->
            <div id="login-form" class="auth-form">
              <h2 class="form-title" [style.color]="colorTextDark">Welcome Back</h2>
              <form (ngSubmit)="simulateLogin($event)">
                <div class="input-group" [style.backgroundColor]="colorInputBg">
                  <i class="icon fa-solid fa-at" [style.color]="colorTextDim"></i>
                  <input type="text" placeholder="Email or Username" [style.color]="colorTextDark">
                </div>
                <div class="input-group" [style.backgroundColor]="colorInputBg">
                  <i class="icon fa-solid fa-lock" [style.color]="colorTextDim"></i>
                  <input #loginPassInput type="password" placeholder="Password" [style.color]="colorTextDark">
                  <span class="toggle-password" (click)="togglePasswordVisibility(loginPassInput, loginEyeIcon)" [style.color]="colorTextDim"><i #loginEyeIcon class="fa-solid fa-eye"></i></span>
                </div>
                <a href="#" class="forgot-password" [style.color]="colorOrangeAccent" (click)="preventRefresh($event)">Forgot Password?</a>
                <button type="submit" class="btn primary" [style.backgroundColor]="colorOrangeAccent">Log In</button>
              </form>
              <div class="separator" [style.color]="colorTextDim">OR</div>
              <button class="btn social" [style.backgroundColor]="colorInputBg" [style.color]="colorTextDark" (click)="simulateLogin($event)">Log In with Google</button>
              <button class="btn social" [style.backgroundColor]="colorInputBg" [style.color]="colorTextDark" (click)="simulateLogin($event)">Log In with Apple</button>
              <div class="switch-link" [style.color]="colorTextDim">
                Don't have an account? <a href="#" (click)="toggleAuthForm($event)" [style.color]="colorOrangeAccent">Sign up now</a>
              </div>
            </div>

            <!-- Signup Form -->
            <div id="signup-form" class="auth-form">
              <h2 class="form-title" [style.color]="colorTextDark">Create Account</h2>
              <form (ngSubmit)="simulateLogin($event)">
                <div class="input-group" [style.backgroundColor]="colorInputBg">
                  <i class="icon fa-solid fa-user" [style.color]="colorTextDim"></i>
                  <input type="text" placeholder="Username" [style.color]="colorTextDark">
                </div>
                <div class="input-group" [style.backgroundColor]="colorInputBg">
                  <i class="icon fa-solid fa-at" [style.color]="colorTextDim"></i>
                  <input type="email" placeholder="Email address" [style.color]="colorTextDark">
                </div>
                <div class="input-group" [style.backgroundColor]="colorInputBg">
                  <i class="icon fa-solid fa-lock" [style.color]="colorTextDim"></i>
                  <input #signupPassInput type="password" placeholder="Password" [style.color]="colorTextDark">
                  <span class="toggle-password" (click)="togglePasswordVisibility(signupPassInput, signupEyeIcon)" [style.color]="colorTextDim"><i #signupEyeIcon class="fa-solid fa-eye"></i></span>
                </div>
                <button type="submit" class="btn primary" [style.backgroundColor]="colorOrangeAccent">Register</button>
              </form>
              <div class="separator" [style.color]="colorTextDim">OR</div>
              <button class="btn social" [style.backgroundColor]="colorInputBg" [style.color]="colorTextDark" (click)="simulateLogin($event)">Sign up with Google</button>
              <button class="btn social" [style.backgroundColor]="colorInputBg" [style.color]="colorTextDark" (click)="simulateLogin($event)">Sign up with Apple</button>
              <div class="switch-link" [style.color]="colorTextDim">
                Already have an account? <a href="#" (click)="toggleAuthForm($event)" [style.color]="colorOrangeAccent">Log in</a>
              </div>
            </div>

          </div>
        </div>
      </div>
    }

    <!-- Main Application Container (Light Theme) -->
    <div id="app-container" [ngClass]="{'active-app': !isAuthScreenVisible()}" [style.backgroundColor]="colorBgPrimary">
      
      @switch (currentView()) {
        @case ('home') {
          <div id="home" class="app-view active-view">
            <div class="app-header" [style.backgroundColor]="colorOrangeAccent">
              <h1>Welcome back, Chef 👋</h1>
              <p>Here's what's happening today</p>
            </div>
            
            <div class="content-padding">
              <div class="card" [style.backgroundColor]="colorCardBg">
                <h2 class="card-title" [style.color]="colorTextDark">Quote of the Day 💬</h2>
                <p [style.color]="colorTextDim">"Good food is the foundation of genuine happiness."</p>
              </div>

              <h2 class="section-title" [style.color]="colorTextDark">Featured Recipes 🧑‍🍳</h2>
              <div class="recipe-grid">
                <div class="recipe-card" [style.backgroundColor]="colorCardBg">
                  <img src="https://placehold.co/400x400/FF5722/FFFFFF?text=Adobo" alt="Chicken Adobo" onerror="this.onerror=null;this.src='https://placehold.co/400x400/FF5722/FFFFFF?text=Adobo';">
                  <div class="recipe-info">
                    <h3 [style.color]="colorTextDark">Chicken Adobo</h3>
                    <p [style.color]="colorTextDim">A classic Filipino dish with tender chicken braise... ⏱️ 40 min</p>
                  </div>
                </div>
                <div class="recipe-card" [style.backgroundColor]="colorCardBg">
                  <img src="https://placehold.co/400x400/007AFF/FFFFFF?text=Sinigang" alt="Sinigang na Baboy" onerror="this.onerror=null;this.src='https://placehold.co/400x400/007AFF/FFFFFF?text=Sinigang';">
                  <div class="recipe-info">
                    <h3 [style.color]="colorTextDark">Sinigang na Baboy</h3>
                    <p [style.color]="colorTextDim">A sour, savory stew made with pork and vegetables ⏱️ 45 min</p>
                  </div>
                </div>
                <div class="recipe-card desktop-only" [style.backgroundColor]="colorCardBg">
                  <img src="https://placehold.co/400x400/4CAF50/FFFFFF?text=Salad" alt="Summer Salad" onerror="this.onerror=null;this.src='https://placehold.co/400x400/4CAF50/FFFFFF?text=Salad';">
                  <div class="recipe-info">
                    <h3 [style.color]="colorTextDark">Summer Salad</h3>
                    <p [style.color]="colorTextDim">Crisp veggies and feta cheese with a citrus vinaigrette. ⏱️ 15 min</p>
                  </div>
                </div>
                <div class="recipe-card desktop-only" [style.backgroundColor]="colorCardBg">
                  <img src="https://placehold.co/400x400/FFC107/FFFFFF?text=Tacos" alt="Fish Tacos" onerror="this.onerror=null;this.src='https://placehold.co/400x400/FFC107/FFFFFF?text=Tacos';">
                  <div class="recipe-info">
                    <h3 [style.color]="colorTextDark">Spicy Tacos</h3>
                    <p [style.color]="colorTextDim">Marinated beef with fresh cilantro and lime. ⏱️ 30 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
        @case ('favorites') {
          <div id="favorites" class="app-view active-view">
            <div class="app-header flex items-center" [style.backgroundColor]="colorOrangeAccent">
              <i class="fa-solid fa-arrow-left text-2xl mr-4 cursor-pointer" (click)="goBack()"></i>
              <h1>Favorite Recipes</h1>
            </div>
            
            <div class="content-padding">
              <div class="input-group search-bar" [style.backgroundColor]="colorCardBg">
                <i class="icon fa-solid fa-magnifying-glass" [style.color]="colorOrangeAccent"></i>
                <input type="text" placeholder="Search recipes..." [style.color]="colorTextDark">
                <i class="icon fa-solid fa-sliders" [style.color]="colorTextDim"></i>
              </div>
              
              <h2 class="section-title" [style.color]="colorTextDark">YOUR FAVORITE RECIPES (2)</h2>
              <div class="card recipe-card-full" [style.backgroundColor]="colorCardBg">
                <img src="https://placehold.co/600x400/90A4AE/FFFFFF?text=Grapes" alt="Roasted Grapes" onerror="this.onerror=null;this.src='https://placehold.co/600x400/90A4AE/FFFFFF?text=Grapes';">
                <div class="recipe-info">
                  <i class="fa-solid fa-heart heart-icon" [style.color]="colorOrangeAccent"></i>
                  <h3 [style.color]="colorTextDark">Roasted Grapes</h3>
                  <p [style.color]="colorTextDim">Sweet and slightly caramelized grapes, perfect as a warm side dish or a simple dessert.</p>
                </div>
              </div>
              <div class="card recipe-card-full" [style.backgroundColor]="colorCardBg">
                <img src="https://placehold.co/600x400/8BC34A/FFFFFF?text=Pesto" alt="Homemade Pesto Pasta" onerror="this.onerror=null;this.src='https://placehold.co/600x400/8BC34A/FFFFFF?text=Pesto';">
                <div class="recipe-info">
                  <i class="fa-solid fa-heart heart-icon" [style.color]="colorOrangeAccent"></i>
                  <h3 [style.color]="colorTextDark">Homemade Pesto Pasta</h3>
                  <p [style.color]="colorTextDim">Fresh basil, pine nuts, and Parmesan create this vibrant Italian classic.</p>
                </div>
              </div>
            </div>
          </div>
        }
        @case ('detect') {
          <div id="detect" class="app-view active-view">
            <!-- Simulated image background for camera view -->
            <div class="camera-view-simulation">
              <div class="detected-ingredients-container">
                <h2 class="detected-title" [style.color]="colorOrangeAccent">🥗 Detected Ingredients</h2>
                <ul class="detected-list" [style.color]="colorTextDark">
                  <li>Grapes</li>
                  <li>Red Wine Vinegar</li>
                  <li>Rosemary</li>
                </ul>
              </div>
            </div>

            <div class="suggestion-section content-padding">
              <h2 class="section-title" [style.color]="colorOrangeAccent">🔍 Here are suggestions based from the ingredients provided</h2>
              
              <div class="card detection-card" [style.backgroundColor]="colorCardBg">
                <img src="https://placehold.co/600x400/90A4AE/FFFFFF?text=Grapes+Recipe" alt="Suggested Recipe" onerror="this.onerror=null;this.src='https://placehold.co/600x400/90A4AE/FFFFFF?text=Grapes+Recipe';">
                <div class="detected-info">
                  <i class="fa-regular fa-heart heart-icon" [style.color]="colorTextDim"></i>
                  <h3 [style.color]="colorTextDark">Roasted Grapes</h3>
                  <p [style.color]="colorTextDim">Sweet and slightly caramelized grapes, perfect as a warm side dish or a simple dessert.</p>
                </div>
              </div>
              <div class="card detection-card desktop-only" [style.backgroundColor]="colorCardBg">
                <img src="https://placehold.co/600x400/FF9800/FFFFFF?text=Chicken+Skewers" alt="Chicken Skewers" onerror="this.onerror=null;this.src='https://placehold.co/600x400/FF9800/FFFFFF?text=Chicken+Skewers';">
                <div class="detected-info">
                  <i class="fa-regular fa-heart heart-icon" [style.color]="colorTextDim"></i>
                  <h3 [style.color]="colorTextDark">Rosemary Chicken Skewers</h3>
                  <p [style.color]="colorTextDim">Marinated chicken and vegetables grilled to perfection.</p>
                </div>
              </div>

              <div class="detection-actions">
                <button class="btn retake" [style.backgroundColor]="colorInputBg" [style.color]="colorTextDark">Retake</button>
                <button class="btn primary reanalyze" [style.backgroundColor]="colorOrangeAccent">Reanalyze</button>
              </div>
            </div>
          </div>
        }
        @case ('account') {
          <div id="account" class="app-view active-view">
            <div class="app-header" [style.backgroundColor]="colorOrangeAccent">
              <h1>My Account</h1>
              <p>Username</p>
              <p>EmailAddress.com</p>
            </div>
            
            <div class="content-padding">
              <div class="card" [style.backgroundColor]="colorCardBg">
                <div class="settings-group">
                  <h2 [style.color]="colorTextDim">SETTINGS & PREFERENCES</h2>
                  <div class="setting-item">
                    <span [style.color]="colorTextDark">Notifications</span>
                    <div class="toggle-switch on" (click)="toggleSetting($event)"></div>
                  </div>
                  <div class="setting-item">
                    <span [style.color]="colorTextDark">Dark Mode</span>
                    <div id="dark-mode-toggle" class="toggle-switch on" (click)="toggleSetting($event)"></div> 
                  </div>
                </div>

                <div class="activity-group">
                  <h2 [style.color]="colorTextDim">ACTIVITY CENTER</h2>
                  <div class="activity-item">
                    <span [style.color]="colorTextDark">Favorites</span>
                    <span [style.color]="colorTextDim">0 &gt;</span>
                  </div>
                  <div class="activity-item">
                    <span [style.color]="colorTextDark">Scan History</span>
                    <span [style.color]="colorTextDim">0 &gt;</span>
                  </div>
                </div>

                <div class="support-group">
                  <h2 [style.color]="colorTextDim">SUPPORT & ABOUT</h2>
                  <div class="support-item">
                    <span [style.color]="colorTextDark">Privacy Policy</span>
                    <span [style.color]="colorTextDim">&gt;</span>
                  </div>
                  <div class="support-item">
                    <span [style.color]="colorTextDark">App Version</span>
                    <span [style.color]="colorTextDim">1.0.0</span>
                  </div>
                </div>
              </div>
              
              <button class="log-out-btn" [style.backgroundColor]="colorRedAccent" (click)="logout()">Log Out</button>
            </div>
          </div>
        }
        @default {
          <!-- Should not happen, but safe fallback -->
          <div class="text-center p-8" [style.color]="colorTextDark">Loading...</div>
        }
      }

    </div>

    <!-- Bottom Navigation Bar -->
    @if (!isAuthScreenVisible()) {
      <div id="nav-bar" [style.backgroundColor]="colorCardBg">
        <div class="nav-item" [ngClass]="{'active': currentView() === 'home'}" (click)="switchView('home')">
          <i class="fa-solid fa-house"></i>
          <span>Home</span>
        </div>
        <div class="nav-item" [ngClass]="{'active': currentView() === 'favorites'}" (click)="switchView('favorites')">
          <i class="fa-solid fa-heart"></i>
          <span>Favorites</span>
        </div>
        <div class="nav-item" [ngClass]="{'active': currentView() === 'detect'}" (click)="switchView('detect')">
          <i class="fa-solid fa-camera"></i>
          <span>Scan</span>
        </div>
        <div class="nav-item" [ngClass]="{'active': currentView() === 'account'}" (click)="switchView('account')">
          <i class="fa-solid fa-user"></i>
          <span>Account</span>
        </div>
      </div>
    }
  `,
  styles: [`
    /* --- ROOT VARIABLES (Light/Gray Mode) --- */
    :root {
        --color-bg-primary: #575757ff; /* Light Gray Background */
        --color-card-bg: #5c5c5cff; /* White for Cards/Forms/Nav */
        --color-orange-accent: #FF5722; /* Primary Accent */
        --color-red-accent: #EF5350; /* Log Out Accent */
        --color-text-dark: #414040ff; /* Dark Text */
        --color-text-dim: #666666; /* Medium Gray Dim Text */
        --color-input-bg: #acacacff; /* Light Gray for actual input fields */
        --color-shadow: rgba(0, 0, 0, 0.1); /* Lighter shadow for depth */
        --color-shadow-soft: rgba(0, 0, 0, 0.05); /* Softer shadow for clean look */
    }

    /* --- RESET & BASE STYLING (Light Mode Default) --- */
    :host {
        display: block;
        height: 100vh;
        background-color: var(--color-bg-primary);
        font-family: 'Inter', sans-serif;
        color: var(--color-text-dark); /* Set default text to dark */
        font-size: 16px; 
    }
    
    /* Global Container Setup for Full-Height Scrolling */
    #app-container {
        min-height: 100vh;
        padding-bottom: 70px; 
        display: none;
        max-width: 2000px; 
        margin: 0 auto;
        background-color: var(--color-bg-primary);
    }
    #app-container.active-app {
        display: block;
    }
    
    /* General content padding for desktop and mobile */
    .content-padding {
      padding: 0 20px;
    }
    @media (min-width: 768px) {
      .content-padding {
        padding: 0 30px;
      }
    }


    /* -------------------------------------------
        SECTION 1: LOGIN/SIGNUP STYLES (Cleaned Up)
        ------------------------------------------- */

    .main-body {
        background-color: var(--color-bg-primary); /* Light Gray Background */
        background-size: cover;
        background-position: center;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        z-index: 1000;
        transition: opacity 0.5s ease;
    }
    
    .main-body.hidden-auth {
        opacity: 0;
        pointer-events: none;
    }

    .form-container {
        /* White Card Look, clearly visible against the gray background */
        background: var(--color-card-bg); 
        border-radius: 20px;
        padding: 30px 20px;
        width: 100%;
        max-width: 400px;
        /* Lighter, prominent shadow */
        box-shadow: 0 10px 30px var(--color-shadow); 
        position: relative;
        overflow: hidden; 
        border: 1px solid var(--color-input-bg); /* Subtle border for definition */
    }
    @media (min-width: 768px) {
        .form-container {
            padding: 40px;
        }
    }

    .form-header {
      text-align: center;
      margin-bottom: 25px;
    }

    .logo {
        font-family: 'Georgia', serif;
        font-size: 36px;
        color: var(--color-orange-accent);
        margin-bottom: 5px;
    }

    .tagline {
        font-size: 14px;
        color: var(--color-text-dim);
    }
    
    .form-title {
        font-size: 22px;
        font-weight: 600;
        margin-bottom: 25px;
        color: var(--color-text-dark); /* Dark text on white background */
    }

    .form-wrapper {
        display: flex;
        width: 200%; 
        /* Smoother transition */
        transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94); 
    }

    .form-wrapper.show-signup {
        transform: translateX(-50%);
    }

    .auth-form {
        width: 110%;
        padding: 0 10px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: left;
        text-align: center;
        transition: opacity 0.6s ease;
    }
    
    .form-wrapper.show-signup .auth-form:first-child { opacity: 0; pointer-events: none; }
    .form-wrapper:not(.show-signup) .auth-form:last-child { opacity: 0; pointer-events: none; }


    .input-group {
        position: relative;
        margin-bottom: 20px; 
        background: var(--color-input-bg); /* Very light gray */
        border-radius: 10px;
        display: flex;
        align-items: center;
        padding: 10px 15px; 
        width: 97%; 
        border: 1px solid var(--color-input-bg); 
        transition: border-color 0.2s ease;
    }
    .input-group:focus-within {
        border-color: var(--color-orange-accent); 
        box-shadow: 0 0 0 1px var(--color-orange-accent);
    }

    .input-group input {
        background: none;
        border: none;
        outline: none;
        color: var(--color-text-dark); /* Dark text */
        padding: 0 10px;
        flex-grow: 1;
        font-size: 16px;
    }
    .input-group input::placeholder {
        color: var(--color-text-dim);
    }

    .icon {
        font-size: 18px;
        color: var(--color-text-dim); 
    }
    
    .toggle-password {
        cursor: pointer;
        padding: 5px;
        margin-right: -5px;
        color: var(--color-text-dim);
    }
    
    .forgot-password {
        text-decoration: none;
        font-size: 14px;
        align-self: flex-end;
        margin-bottom: 20px;
        transition: color 0.2s;
    }
    
    /* Buttons */
    .btn {
        width: 105%; 
        padding: 15px;
        border: none;
        border-radius: 10px;
        font-size: 16px;
        cursor: pointer;
        margin-bottom: 12px; 
        font-weight: 600;
        box-shadow: 0 3px 6px var(--color-shadow-soft); 
        transition: all 0.2s;
    }
    .btn:hover {
        opacity: 0.9;
        transform: translateY(-1px);
    }
    .btn.primary { color: white; }
    .btn.social { 
        background: var(--color-input-bg); /* Use lighter background for social buttons */
        color: var(--color-text-dark); /* Dark text for contrast */
        border: 1px solid var(--color-input-bg);
        font-weight: 400; 
    }

    /* Separator for social login */
    .separator {
      margin: 20px 0 15px 0;
      color: var(--color-text-dim);
      font-size: 14px;
      position: relative;
      width: 100%;
      text-align: center;
    }
    .separator::before, .separator::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 40%;
      height: 1px;
      background: var(--color-input-bg);
    }
    .separator::before { left: 0; }
    .separator::after { right: 0; }
    
    .switch-link {
        margin-top: 25px;
        font-size: 14px;
        color: var(--color-text-dim);
    }
    .switch-link a {
        font-weight: bold;
        text-decoration: none;
        cursor: pointer;
        transition: opacity 0.2s;
    }
    .switch-link a:hover {
        opacity: 0.8;
    }

    /* -------------------------------------------
        SECTION 2: APP SCREENS STYLING
        ------------------------------------------- */

    .app-view {
        width: 100%;
        background-color: var(--color-bg-primary);
        color: var(--color-text-dark);
    }
    
    /* Section Titles */
    .section-title {
        margin-top: 30px;
        margin-bottom: 15px;
        font-size: 18px;
        font-weight: 600;
    }
    @media (min-width: 768px) {
        .section-title {
            font-size: 24px;
        }
    }


    /* Header Styling */
    .app-header {
        color: white; /* Header text remains white for contrast with orange accent */
        padding: 30px 20px 20px;
        margin: 0; 
        box-shadow: 0 4px 10px var(--color-shadow);
        border-bottom-left-radius: 10px;
        border-bottom-right-radius: 10px;
    }
    .app-header h1 {
        font-size: 28px;
        margin-bottom: 5px;
    }
    .app-header p {
        color: rgba(255, 255, 255, 0.8);
        font-size: 14px;
    }
    @media (min-width: 768px) {
        .app-header {
            padding: 40px 30px 30px;
        }
        .app-header h1 {
            font-size: 32px;
        }
    }

    /* Card Components (Quote of the Day, Settings, etc.) */
    .card {
        background-color: var(--color-card-bg); /* White background */
        border-radius: 15px;
        padding: 20px;
        margin-bottom: 20px; 
        box-shadow: 0 4px 10px var(--color-shadow);
    }
    .card-title {
        font-size: 18px;
        font-weight: 600;
        margin-top: 0;
    }

    /* Recipe Card Styling (Home View) */
    .recipe-grid {
        display: flex;
        gap: 15px;
        overflow-x: auto;
        padding-bottom: 20px; 
        /* Remove padding here, use .content-padding for the wrapper */
        margin-left: -20px; 
        margin-right: -20px;
        padding-left: 20px;
        padding-right: 20px;
    }
    @media (min-width: 768px) {
        .recipe-grid {
            overflow-x: hidden;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 25px;
            margin: 0;
            padding: 0;
        }
    }

    .recipe-card {
        min-width: 280px; 
        max-width: 480px;
        height: 300px; 
        overflow: hidden;
        border-radius: 15px;
        box-shadow: 0 4px 8px var(--color-shadow);
        background-color: var(--color-card-bg);
        flex-shrink: 0;
    }
    .recipe-card img {
        width: 100%;
        height: 60%; 
        object-fit: cover;
    }
    .recipe-card .recipe-info {
        padding: 10px 10px;
        height: 40%;
    }
    .recipe-card .recipe-info h3 {
        font-size: 16px;
        margin: 0 0 5px 0;
    }
    .recipe-card .recipe-info p {
        font-size: 12px;
        margin: 0;
    }

    .desktop-only { display: none; }
    @media (min-width: 768px) { .desktop-only { display: block; } }


    /* Full Recipe Card Styling (Favorites/Detect View) */
    .recipe-card-full {
        position: relative;
        padding: 0;
        height: auto;
        margin-bottom: 15px; 
    }
    .recipe-card-full img {
        width: 100%;
        height: 120px; 
        object-fit: cover;
        border-top-left-radius: 15px;
        border-top-right-radius: 15px;
    }
    .recipe-card-full .recipe-info {
        padding: 15px;
        position: relative;
    }
    @media (min-width: 600px) {
        .recipe-card-full {
            display: flex;
            height: 150px;
        }
        .recipe-card-full img {
            width: 40%;
            height: 100%;
            border-radius: 15px 0 0 15px; 
        }
        .recipe-card-full .recipe-info {
            flex-grow: 1;
            padding: 20px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
    }
    
    /* Search Bar in Favorites View */
    .search-bar {
        margin-top: 20px;
        margin-bottom: 30px;
        background-color: var(--color-card-bg); /* White search bar */
        border-radius: 10px;
        padding: 12px 15px;
        display: flex;
        align-items: center;
        box-shadow: 0 4px 8px var(--color-shadow-soft);
    }
    .search-bar input {
      flex-grow: 1;
      background: none;
      border: none;
      outline: none;
      padding: 0 10px;
      font-size: 16px;
    }
    .search-bar .icon {
        color: var(--color-orange-accent);
    }

    /* Detection View Styling */
    #detect {
        padding: 0; 
    }
    
    .camera-view-simulation {
        height: 350px; 
        background-image: url('https://placehold.co/1200x600/666666/FFFFFF?text=Camera+Feed');
        background-size: cover;
        background-position: center;
        position: relative;
        display: flex;
        align-items: flex-end;
    }
    .detected-ingredients-container {
        /* Overlay over the camera view */
        background: rgba(168, 168, 168, 0.7); 
        padding: 15px 20px;
        border-top-left-radius: 10px;
        border-top-right-radius: 10px;
        width: 100%;
        box-sizing: border-box;
    }
    .detected-ingredients-container h2 {
        margin: 0 0 5px 0;
        padding: 0;
        font-size: 16px;
        color: white; /* Text here must be white for contrast */
    }
    .detected-list {
        list-style: none;
        padding-left: 0;
        margin: 0;
        font-size: 14px;
        font-weight: 500;
        color: white; /* Text here must be white for contrast */
    }
    
    .suggestion-section {
        padding-top: 20px;
        max-width: 2000px;
    }

    .detection-card {
        background-color: var(--color-card-bg); 
        padding: 0;
        overflow: hidden;
    }
    .detection-card img {
        height: 190px;
        border-radius: 10px 15px 10px 0;
    }
    .detection-card .detected-info {
        padding: 15px;
    }

    .detection-actions {
        display: flex;
        gap: 15px;
        padding-bottom: 20px;
    }
    .detection-actions .btn {
        width: 50%;
    }
    .btn.retake {
        background-color: var(--color-input-bg);
        color: var(--color-text-dark);
        border: 1px solid var(--color-input-bg);
        box-shadow: none;
    }
    
    /* Account View Specifics */
    .log-out-btn {
        width: 100%;
        padding: 15px;
        border: none;
        border-radius: 10px;
        font-size: 16px;
        cursor: pointer;
        font-weight: bold;
        color: white;
        margin-top: 10px;
        margin-bottom: 10px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
    
    .settings-group, .activity-group, .support-group {
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 1px solid var(--color-input-bg);
    }
    .settings-group h2, .activity-group h2, .support-group h2 {
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 10px;
        padding: 0; 
        color: var(--color-text-dim) !important;
    }
    .setting-item, .activity-item, .support-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 0;
        border-bottom: 1px solid var(--color-input-bg);
    }
    .setting-item:last-child, .activity-item:last-child, .support-item:last-child {
        border-bottom: none;
    }
    
    /* Toggle Switch */
    .toggle-switch {
        width: 45px;
        height: 25px;
        border-radius: 15px;
        cursor: pointer;
        position: relative;
        background-color: var(--color-input-bg);
        transition: background-color 0.2s;
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .toggle-switch::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 2px;
        width: 21px;
        height: 21px;
        background-color: var(--color-card-bg); /* White switch dot */
        border-radius: 50%;
        transition: transform 0.2s, background-color 0.2s;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }

    .toggle-switch.on {
        background-color: var(--color-orange-accent);
    }

    .toggle-switch.on::after {
        transform: translateX(20px);
    }

    /* -------------------------------------------
        SECTION 3: BOTTOM NAVIGATION BAR STYLES
        ------------------------------------------- */
    
    #nav-bar {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        height: 60px;
        display: flex;
        justify-content: space-around;
        align-items: center;
        background-color: var(--color-card-bg); /* White background */
        box-shadow: 0 -4px 10px var(--color-shadow); 
        z-index: 500;
        border-top: 1px solid var(--color-input-bg); 
        max-width: 2000px; 
        margin: 0 auto; 
    }
    .nav-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;
        color: var(--color-text-dim);
        transition: color 0.2s;
        padding: 0 5px; 
    }
    .nav-item i {
        font-size: 20px;
        margin-bottom: 3px;
    }
    .nav-item span {
        font-size: 10px;
        font-weight: 500;
    }

    .nav-item.active {
        color: var(--color-orange-accent);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // State Signals
  isAuthScreenVisible = signal(true); 
  showSignup = signal(false); 
  currentView: WritableSignal<'home' | 'favorites' | 'detect' | 'account'> = signal('home');

  // Custom variables for easy reference in template/styles (updated for Light Theme)
  readonly colorOrangeAccent = '#FF5722';
  readonly colorRedAccent = '#EF5350';
  readonly colorBgPrimary = '#F4F4F4'; // Light Gray Background
  readonly colorCardBg = '#FFFFFF'; // White Card/Container
  readonly colorTextDark = '#333333'; // Dark Text
  readonly colorTextDim = '#666666'; // Dim Text
  readonly colorInputBg = '#EFEFEF'; // Input background

  /**
   * Prevents the default action of an anchor tag (which is often a page refresh).
   */
  preventRefresh(event: Event) {
    event.preventDefault();
  }

  /**
   * Toggles between the Login and Signup forms by updating the showSignup signal.
   * @param event The click event to prevent refresh.
   */
  toggleAuthForm(event: Event) {
    event.preventDefault();
    this.showSignup.update(val => !val);
  }

  /**
   * Simulates a successful login/register process and transitions to the main app view.
   * @param event The form submission event.
   */
  simulateLogin(event: Event) {
    event.preventDefault(); 
    
    if (this.isAuthScreenVisible()) {
      console.log('Simulating successful authentication (bypass mode). Transitioning to Home...');
      this.isAuthScreenVisible.set(false);
    }
  }

  /**
   * Logs the user out by setting the authentication screen visibility to true.
   */
  logout() {
    console.log('Logging out. Returning to authentication screen...');
    this.isAuthScreenVisible.set(true);
    this.currentView.set('home'); 
  }

  /**
   * Switches the active view in the main application.
   * @param view The target view name.
   */
  switchView(view: 'home' | 'favorites' | 'detect' | 'account') {
    this.currentView.set(view);
  }

  /**
   * Handles the back button functionality, currently switches back to the home view.
   */
  goBack() {
    this.currentView.set('home');
  }

  /**
   * Toggles the visibility of the password input field.
   * @param input The HTML input element for the password.
   * @param icon The HTML icon element for the eye/slash.
   */
  togglePasswordVisibility(input: HTMLInputElement, icon: HTMLElement) {
    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    } else {
      input.type = 'password';
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  }

  /**
   * Toggles the visual state of the custom setting switch.
   * @param event The click event.
   */
  toggleSetting(event: Event) {
    const target = event.currentTarget as HTMLElement;
    target.classList.toggle('on');
    // Note: 'off' class is only needed for initial state if not 'on', but for toggling, just 'on' state is sufficient to change background/position.
  }
}