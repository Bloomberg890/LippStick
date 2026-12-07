# 💄 LippStick

**Lipsticks all around the World!**

LippStick is a lipstick discovery web application that lets users explore lipstick products from different brands, browse shades, view product details, and discover their next favourite lipstick.

## ✨ Features

- **Explore Lipsticks:** Browse lipstick products from various brands.
- **Product Details:** View brand, product name, price, description, and ratings.
- **Colour Palette:** Explore available lipstick shades using their colour swatches.
- **Filter Products:** Search and filter lipsticks based on categories and product tags.
- **Product Links:** Visit the original product pages to learn more or purchase.

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, Bootstrap, EJS
- **Backend:** Node.js, Express.js
- **API Requests:** Axios
- **Data Source:** [Makeup API](https://makeup-api.herokuapp.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed on your system.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Bloomberg890/LippStick
   ```

2. Navigate to the project directory:

   ```bash
   cd LippStick
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   node index.js
   ```

5. Open your browser and visit:

   ```text
   http://localhost:3000
   ```

*Adjust the start command if your server entry file has a different name.*

## 🌐 API

LippStick uses the Makeup API to retrieve product information.

**API Endpoint:**

```text
https://makeup-api.herokuapp.com/api/v1/products.json?product_type=lipstick
```

The API provides product information including:
- Brand and product name
- Price and currency
- Product description
- Product images
- Ratings
- Available colours and hex codes
- Product links

## 📸 Preview
<img width="1387" height="846" alt="Screenshot 2026-12-07 084124" src="https://github.com/user-attachments/assets/a3497cfb-6631-4d13-b6f6-ce07d01c69c7" />
<img width="1065" height="828" alt="Screenshot 2026-12-07 082940" src="https://github.com/user-attachments/assets/c932efbc-514a-48e5-82b9-d75b05758693" />
<img width="1441" height="817" alt="Screenshot 2026-12-07 084313" src="https://github.com/user-attachments/assets/91b00425-102a-4e96-bcf5-fdad53144916" />

## 📄 License

This project is intended for educational and personal use.
