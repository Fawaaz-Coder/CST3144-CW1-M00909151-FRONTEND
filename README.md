# CST3144-CW1-M00909151-FRONTEND

Frontend for my CST3144 Full Stack Development coursework (After School Activities). Built with HTML, CSS, Bootstrap 5, Font Awesome, and Vue.js 2.7.

## What it does
- Displays a list of after-school lessons fetched from the backend API
- Lets users sort lessons by subject, location, price, or available spaces (ascending or descending)
- Filter lessons by teacher or search across lessons using the search bar
- Add and remove lessons in the shopping cart (updates remaining spaces)
- Checkout form with validation for name, phone number, and zip code, plus order submission

## Files
- `index.html` - Page layout, Vue directives, and CDN links for Bootstrap, Font Awesome, and Vue
- `app.js` - Vue instance, data, computed properties, and fetch calls to the backend
- `style.css` - Custom styling for the navbar, sidebar, lesson cards, and cart page

## How to run
Open `index.html` using Live Server in VS Code (make sure `serverUrl` in `app.js` points to the running backend).
