# CST3144-CW1-M00909151-FRONTEND

Frontend web application for the **CST3144 Full Stack Development** coursework (**After School Activities**), built for student ID **M00909151**.

This repo contains the client-side Vue.js application that connects to the separate Express.js + MongoDB backend REST API.

## Technologies Used
- **HTML5 & CSS3** (`index.html`, `style.css`)
- **Bootstrap 5.3.3** (responsive grid, cards, forms, and validation styles)
- **Font Awesome 6.5.1** (icons for lessons, search, cart, and filters)
- **Vue.js 2.7.16** via CDN (`app.js`)
- **Fetch API (Promises)** for `GET`, `POST`, and `PUT` requests to the backend

## Features Implemented

### 1. Displaying Lessons
- On page load, Vue's `created()` hook calls `fetchLessons()` to send a `GET /lessons` request to the backend.
- Lessons are rendered in a responsive card grid using `v-for="lesson in sortedLessons"` with `:key="lesson._id"`.
- Each card shows the lesson image (loaded from the backend's `/images` middleware), Font Awesome icon, subject (`topic`), teacher name, Dubai location, remaining spaces, and price in AED.

### 2. Sorting & Filtering
- Users can sort lessons by **Subject** (`topic`), **Location** (`location`), **Price** (`price`), or **Availability** (`space`) in **Ascending** or **Descending** order.
- Implemented through the `sortedLessons` computed property, which copies the lessons array (`slice()`) before sorting so the original list is not mutated.
- Includes a **Teacher** dropdown filter populated dynamically from the loaded lessons via the `teacherList` computed property.

### 3. Backend Search (Challenge Task)
- Typing in the search bar triggers `searchLessons()` on every input (`v-on:input`).
- Sends `GET /search?q=...` (using `encodeURIComponent`) to the backend and updates `lessons` with the returned matches.

### 4. Shopping Cart
- Clicking **Add to Cart** (`addToCart`) reduces the lesson's `space` by `1` and adds or increments the item in `cart`.
- When `space` reaches `0`, `canAddToCart(lesson)` returns `false`, disabling the button and changing its label to **Sold Out**.
- The **Shopping Cart** button in the header displays `cartItemCount` (total spaces in cart) and stays disabled while the cart is empty.
- Inside the cart view (`toggleCart`), users can review their items, see row subtotals and `cartTotalPrice`, and click **Remove** (`removeFromCart`) to return spaces back to the lesson list.

### 5. Checkout & Validation
- Includes a live **Order Information** preview alongside the checkout form.
- Form fields: First Name, Last Name, Phone, Address, City, Emirate/State dropdown (all 7 UAE Emirates), Zip/Postal Code, **Ship as gift?** checkbox (using `true-value` and `false-value`), and Delivery Method radio buttons (`Home` / `Business`).
- Client-side validation in computed properties:
  - `isNameValid`: checks both first and last name are filled and contain only letters (`a-z`, `A-Z`) or spaces.
  - `isPhoneValid`: checks phone is non-empty and contains only digits (`0-9`) with an optional `+` at the start.
  - `isZipValid`: allows only digits (`0-9`) when entered.
  - `isCheckoutEnabled`: keeps **Place Order** disabled until validation passes and the cart is not empty.
- Clicking **Place Order** (`submitOrder`) sends `POST /orders` to save the order in MongoDB, then uses `Promise.all` to send `PUT /lessons/:id` for each booked lesson to update its remaining `space` in the database, then shows a confirmation message and resets the cart/form.

## Project Structure
- `index.html` - Page layout, Bootstrap/Font Awesome/Vue CDN links, and Vue template directives (`v-if`, `v-else`, `v-for`, `v-model`, `v-on`, `v-bind`)
- `app.js` - Vue instance (`data`, `created`, `computed`, `methods`) and all `fetch` API calls
- `style.css` - Custom CSS variables and styling for the navbar, filter sidebar, lesson cards, and checkout boxes

## How to Run Locally
1. Make sure the backend server (`server.js`) is running.
2. Check `serverUrl` at the top of `app.js` (e.g. `http://localhost:3000` for local testing, or the Render URL for production).
3. Open `index.html` using VS Code **Live Server** (or host the repository via **GitHub Pages**).
