<div class="top-banner" id="top-banner">
    <p id="greeting" class="top-banner-greeting"></p>
    <a href="/cart.html" id="cart-banner" class="cart-banner-link"></a>
    <button class="menu-toggle" aria-label="Toggle menu"><img src="images/menu.svg" alt=""></button>
    <nav class="header-menu" aria-label="Main menu">
      <a href="/login.html" id="login">Log in</a>
      <a href="/signup.html" id="signup">Sign up</a>
      <button class="main-btn" id="logout-btn">Log out</button>
      <form role="search">
        <label for="search-input" class="visually-hidden">Search products</label>
        <input type="text" placeholder="Search..." id="search-input" autocomplete="off">
      </form>
    </nav> 
  </div>

  .top-banner {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 1em;
    padding: var(--space-md) var(--space-md);
    background-color: var(--color-bg-lightest);
    position: sticky;
    top: 0;
    z-index: 1;
}

.top-banner-greeting {
    font-size: .8em;
    margin: 0;
    margin-right: auto;
}

.top-banner input {
    margin-left: var(--space-md);
    padding: var(--space-sm);
    border: none;
    border-radius: var(--radius-md);
    background-color: var(--color-input-bg);
    color: white;
}

.top-banner input::placeholder {
    color: var(--color-placeholder);
    transition: color 0.2s ease;
}

.top-banner input:focus::placeholder {
  color: transparent;
}