# EX.No: 05 - COMPLEX PROBLEM: RESTAURANT WEBSITE

**Date:** 02-12-2026

## AIM
To design a restaurant website named Little Lemon using HTML and CSS.

## ALGORITHM
1. Create the home page with the restaurant logo, navigation bar and promotional banner.
2. Create a menu page with food categories, descriptions and prices.
3. Create an administration page with six staff members, photos and designations.
4. Create a contact page with the restaurant address, phone number and email.
5. Apply a common colour scheme using an external CSS file.
6. Test all pages and navigation links in a web browser.

## PROGRAM
The following program files are used to build the complete website.
### index.html

```html
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Little Lemon | Home</title><link rel="stylesheet" href="style.css"></head>
<body>
<header class="brand"><a href="index.html" class="brand-link"><span class="lemon-mark">◖</span><span class="brand-name">LITTLE LEMON</span></a></header>
<nav class="nav"><a class="active" href="index.html">Home</a><a href="menu.html">Menu</a><a href="administration.html">Administration</a><a href="contact.html">Contact Us</a></nav>
<main class="wrap">
<section class="banner"><div><h1>Fresh Flavours, Every Day!</h1><p>Discover delicious food made with fresh ingredients and served with a little extra sunshine. Visit Little Lemon this weekend and enjoy something special.</p></div></section>
<section class="home-cards">
<article class="home-card"><h2>Our New Menu</h2><img src="https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&auto=format&fit=crop" alt="Grilled food skewers"><p>Explore our freshly prepared starters, tasty main courses, desserts and refreshing drinks. There is something delicious for everyone.</p><a href="menu.html">See our new menu</a></article>
<article class="home-card"><h2>Book a Table</h2><img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop" alt="Fresh colourful restaurant salad"><p>Planning a meal with friends or family? Get in touch with our team and arrange your visit. We will be happy to welcome you.</p><a href="contact.html">Book your table now</a></article>
<article class="home-card"><h2>Opening Hours</h2><img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&auto=format&fit=crop" alt="Chef preparing food in a restaurant"><p>Visit us for a relaxed meal and friendly service. Our kitchen is ready to serve you throughout the week.</p><ul class="hours"><li>Mon - Fri: 10am - 10pm</li><li>Saturday: 10am - 11pm</li><li>Sunday: 11am - 9pm</li></ul></article>
</section>
</main>
<footer class="footer"><div class="footer-mark">🍋</div><div class="footer-line"></div><p>Designed and Developed by <strong>Anish</strong></p></footer>
</body></html>

```

### menu.html

```html
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Menu | Little Lemon</title><link rel="stylesheet" href="style.css"></head><body>
<header class="brand"><a href="index.html" class="brand-link"><span class="lemon-mark">◖</span><span class="brand-name">LITTLE LEMON</span></a></header><nav class="nav"><a href="index.html">Home</a><a class="active" href="menu.html">Menu</a><a href="administration.html">Administration</a><a href="contact.html">Contact Us</a></nav>
<main class="wrap page"><section class="page-banner"><h1>Our Menu</h1><p>Freshly prepared favourites for every appetite.</p></section>
<div class="menu-section"><h2>Starters</h2><div class="food-grid"><article class="food-card"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700&auto=format&fit=crop" alt="Tomato soup"><h3>Tomato Basil Soup</h3><p>Slow-cooked tomato soup with fresh basil.</p><b>₹149</b></article><article class="food-card"><img src="https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=700&auto=format&fit=crop" alt="Garlic bread"><h3>Garlic Bread</h3><p>Toasted bread with garlic and herbs.</p><b>₹129</b></article></div>
<h2>Main Course</h2><div class="food-grid"><article class="food-card"><img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700&auto=format&fit=crop" alt="Pasta"><h3>Creamy Pasta</h3><p>Pasta tossed in a smooth, creamy sauce.</p><b>₹249</b></article><article class="food-card"><img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&auto=format&fit=crop" alt="Pizza"><h3>Garden Pizza</h3><p>Cheese, peppers, olives and fresh vegetables.</p><b>₹299</b></article></div>
<h2>Desserts & Drinks</h2><div class="food-grid"><article class="food-card"><img src="https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700&auto=format&fit=crop" alt="Cheesecake"><h3>Lemon Cheesecake</h3><p>Light cheesecake with a lemon finish.</p><b>₹179</b></article><article class="food-card"><img src="https://images.unsplash.com/photo-1513558161293-c8b0a5a1f4aa?w=700&auto=format&fit=crop" alt="Lemon drink"><h3>Fresh Lemonade</h3><p>Fresh lemon juice with a little sweetness.</p><b>₹89</b></article></div></div></main>
<footer class="footer"><div class="footer-mark">🍋</div><div class="footer-line"></div><p>Designed and Developed by <strong>Anish</strong></p></footer></body></html>

```

### administration.html

```html
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Administration | Little Lemon</title><link rel="stylesheet" href="style.css"></head><body>
<header class="brand"><a href="index.html" class="brand-link"><span class="lemon-mark">◖</span><span class="brand-name">LITTLE LEMON</span></a></header><nav class="nav"><a href="index.html">Home</a><a href="menu.html">Menu</a><a class="active" href="administration.html">Administration</a><a href="contact.html">Contact Us</a></nav>
<main class="wrap page"><section class="page-banner"><h1>Our Administration</h1><p>Meet the people who make Little Lemon special.</p></section><div class="team-grid">
<article class="team-card"><img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop&crop=faces" alt="Arun Kumar"><h3>Arun Kumar</h3><p>Restaurant Manager</p></article>
<article class="team-card"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=600&fit=crop&crop=faces" alt="Priya Sharma"><h3>Priya Sharma</h3><p>Head Chef</p></article>
<article class="team-card"><img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop&crop=faces" alt="Rahul Menon"><h3>Rahul Menon</h3><p>Assistant Chef</p></article>
<article class="team-card"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=600&fit=crop&crop=faces" alt="Meera Nair"><h3>Meera Nair</h3><p>Operations Coordinator</p></article>
<article class="team-card"><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=600&fit=crop&crop=faces" alt="Vikram Das"><h3>Vikram Das</h3><p>Customer Relations</p></article>
<article class="team-card"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=600&fit=crop&crop=faces" alt="Ananya Rao"><h3>Ananya Rao</h3><p>Accounts Manager</p></article>
</div></main><footer class="footer"><div class="footer-mark">🍋</div><div class="footer-line"></div><p>Designed and Developed by <strong>Anish</strong></p></footer></body></html>

```

### contact.html

```html
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Contact Us | Little Lemon</title><link rel="stylesheet" href="style.css"></head><body>
<header class="brand"><a href="index.html" class="brand-link"><span class="lemon-mark">◖</span><span class="brand-name">LITTLE LEMON</span></a></header><nav class="nav"><a href="index.html">Home</a><a href="menu.html">Menu</a><a href="administration.html">Administration</a><a class="active" href="contact.html">Contact Us</a></nav>
<main class="wrap page"><section class="page-banner"><h1>Contact Us</h1><p>We would love to hear from you.</p></section><div class="contact-grid"><section class="contact-card"><h2>Visit Little Lemon</h2><p><b>Address</b><br>12 Main Road, Anjugramam, Tamil Nadu, India</p><p><b>Phone</b><br>+91 98765 43210</p><p><b>E-mail</b><br>hello@littlelemon.example</p><p><b>Opening Hours</b><br>Mon - Fri: 10am - 10pm<br>Saturday: 10am - 11pm<br>Sunday: 11am - 9pm</p></section><section class="contact-card message-card"><h2>Come and say hello!</h2><p>Enjoy fresh food, friendly service and a welcoming atmosphere at Little Lemon.</p><p>For table bookings, please call us or send an email.</p><a class="contact-button" href="mailto:hello@littlelemon.example">Email us</a></section></div></main><footer class="footer"><div class="footer-mark">🍋</div><div class="footer-line"></div><p>Designed and Developed by <strong>Anish</strong></p></footer></body></html>

```

### style.css

```css
*{box-sizing:border-box}
:root{--page:#edf0ef;--green:#49645a;--nav:#303030;--peach:#f5e4d3;--text:#171717}
body{margin:0;background:var(--page);color:var(--text);font-family:Georgia,"Times New Roman",serif;line-height:1.55}
.brand{height:220px;display:flex;justify-content:center;align-items:center;padding:20px}
.brand-link{display:flex;align-items:center;gap:28px;text-decoration:none;color:var(--green)}
.lemon-mark{width:86px;height:122px;display:flex;align-items:center;justify-content:center;background:var(--green);color:var(--page);font-family:Arial,sans-serif;font-size:100px;line-height:1;transform:rotate(-25deg);border-radius:65% 35% 60% 40%;position:relative}
.lemon-mark:after{content:"";position:absolute;width:28px;height:18px;border:3px solid var(--page);border-radius:100% 0 100% 0;top:7px;right:7px;transform:rotate(25deg)}
.brand-name{font-family:Georgia,serif;font-size:clamp(2rem,4.2vw,3rem);font-weight:bold;letter-spacing:8px;color:var(--green)}
.wrap{width:calc(100% - 10%);max-width:1200px;margin:0 auto}
.nav{width:calc(100% - 10%);max-width:1200px;margin:0 auto 36px;background:var(--nav);border-radius:18px;display:flex;justify-content:space-around;align-items:center;min-height:54px;padding:5px 12px;gap:10px}
.nav a{color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold;font-size:1.1rem;padding:9px 16px;border-radius:10px}
.nav a:hover,.nav a.active{color:#f5d77c}
.banner{height:205px;border-radius:19px;overflow:hidden;display:flex;align-items:flex-end;padding:22px 24px;color:white;background:linear-gradient(90deg,rgba(25,28,27,.62),rgba(25,28,27,.2)),url("https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1600&auto=format&fit=crop") center 48%/cover}
.banner h1{font-size:clamp(2rem,4vw,2.8rem);margin:0 0 12px;color:white}.banner p{max-width:780px;margin:0;font-size:.98rem;font-weight:bold}
.home-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:18px 0 24px}
.home-card{background:var(--peach);border-radius:20px;padding:18px;min-width:0}
.home-card h2{font-size:1.55rem;margin:8px 0 28px;color:#111}
.home-card img{width:100%;height:195px;object-fit:cover;display:block;margin-bottom:22px}
.home-card p{font-size:.98rem;margin:0 0 18px}
.home-card a{color:#0000b8;text-decoration:underline}
.hours{padding-left:24px;margin-top:18px;list-style:none}
.page{padding-bottom:5px}.page-banner{background:var(--peach);padding:25px 30px;border-radius:18px;margin-bottom:24px}.page-banner h1{margin:0;color:#172b23;font-size:2.5rem}.page-banner p{margin:5px 0 0}
.menu-section h2{font-size:1.8rem;margin:28px 0 14px}.food-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}.food-card,.team-card,.contact-card{background:var(--peach);border-radius:18px;padding:18px}.food-card img{width:100%;height:190px;object-fit:cover}.food-card h3,.team-card h3{font-size:1.3rem;margin:10px 0 3px}.food-card p{margin:3px 0 8px}.food-card b{color:var(--green)}
.team-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.team-card{text-align:center}.team-card img{width:100%;height:250px;object-fit:cover}.team-card p{margin:0 0 8px}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.contact-card h2{margin-top:0}.contact-card p{margin:16px 0}.message-card{display:flex;flex-direction:column;justify-content:center}.contact-button{display:inline-block;width:max-content;background:var(--nav);color:white;padding:10px 22px;border-radius:8px;text-decoration:none}
.footer{width:calc(100% - 10%);max-width:1200px;margin:15px auto 0;min-height:150px;display:grid;grid-template-columns:100px 1fr;grid-template-rows:85px 50px;align-items:center;column-gap:28px;padding:0 18px}
.footer-mark{width:74px;height:74px;border:2px solid var(--green);display:flex;align-items:center;justify-content:center;font-size:2.2rem;color:var(--green)}
.footer-line{height:2px;background:#444;width:100%}.footer p{grid-column:1/3;text-align:center;color:#5869ce;margin:10px 0}.footer strong{color:#c62828}
@media(max-width:800px){.brand{height:170px}.lemon-mark{width:60px;height:88px;font-size:72px}.brand-name{letter-spacing:4px}.nav{flex-wrap:wrap;justify-content:center}.nav a{font-size:.95rem}.home-cards{grid-template-columns:1fr}.home-card img{height:230px}.team-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:540px){.wrap,.nav,.footer{width:92%}.brand{height:140px}.brand-link{gap:15px}.lemon-mark{width:45px;height:68px;font-size:56px}.brand-name{font-size:1.45rem;letter-spacing:2px}.nav{margin-bottom:22px}.nav a{padding:7px 9px;font-size:.86rem}.banner{height:230px;padding:18px}.banner p{font-size:.87rem}.food-grid,.team-grid,.contact-grid{grid-template-columns:1fr}.footer{grid-template-columns:70px 1fr;column-gap:15px}}

```
## COLOUR SCHEME
- Page background: Light grey (`#edf0ef`)
- Navigation bar: Dark grey (`#303030`)
- Content cards: Soft peach (`#f5e4d3`)
- Logo and accents: Muted green (`#49645a`)

## OUTPUT
The completed Little Lemon Restaurant website is shown below.

![Little Lemon Restaurant website output](./output.jpg)

The website includes Home, Menu, Administration and Contact Us pages.

## RESULT
Thus, the Little Lemon Restaurant website was successfully designed using HTML and CSS.