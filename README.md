# 🌌 NASA APOD ETL Web Application (Go + PostgreSQL)

## 📖 Overview

This project is a **Go-based ETL pipeline and web application** that fetches data from the **NASA Astronomy Picture of the Day (APOD) API**, processes it, stores it in a PostgreSQL database, and serves it through a web interface.

It demonstrates how real-world systems **extract, transform, load, and cache data efficiently**.

---

## 🚀 Features

* 🌐 Fetches astronomy data from NASA APOD API
* 🔄 Implements **ETL pipeline (Extract → Transform → Load)**
* 🗄 Stores data in **PostgreSQL**
* ⚡ Uses database as a **cache** to reduce API calls
* 📅 Supports **date-based queries**
* 🖼 Displays **images or videos dynamically**
* 🎯 Prevents duplicate data using **ON CONFLICT handling**

---

## 🏗 Architecture

```
User Request (Date)
        ↓
Go Backend Server
        ↓
Check PostgreSQL (Cache)
   ↙            ↘
Data Found     Not Found
   ↓              ↓
Return Data   Call NASA API
                   ↓
             Transform JSON
                   ↓
            Store in Database
                   ↓
              Return Response
```

---

## ⚙️ Tech Stack

* **Backend:** Go (Golang)
* **Database:** PostgreSQL
* **API:** NASA APOD API
* **Frontend:** HTML + CSS
* **Driver:** github.com/lib/pq

---

## 📂 Project Structure

```
nasa-apod-etl
│
├── main.go
├── go.mod
├── templates
│     └── index.html
└── static (optional)
```

---

## 🔑 Setup Instructions

### 1️⃣ Clone the Repository

```
git clone <your-repo-link>
cd nasa-apod-etl
```

---

### 2️⃣ Install Dependencies

```
go mod tidy
```

---

### 3️⃣ Get NASA API Key

* Visit: https://api.nasa.gov
* Generate your API key
* Replace in code:

```go
const apiKey = "YOUR_API_KEY"
```

---

### 4️⃣ Setup PostgreSQL

Create database:

```sql
CREATE DATABASE nasa_apod;
```

Create table:

```sql
CREATE TABLE apod_data (
    date DATE PRIMARY KEY,
    title TEXT,
    explanation TEXT,
    media_type TEXT,
    url TEXT
);
```

Update connection string in `main.go`:

```go
const connStr = "host=localhost port=5432 user=postgres password=YOUR_PASSWORD dbname=nasa_apod sslmode=disable"
```

---

### 5️⃣ Run the Project

```
go run main.go
```

Open in browser:

```
http://localhost:8080
```

---

## 🔄 ETL Pipeline Explanation

### Extract

Fetch data from NASA API:

```
https://api.nasa.gov/planetary/apod
```

---

### Transform

Convert JSON response into Go struct:

```go
json.Unmarshal(body, &apod)
```

---

### Load

Store processed data into PostgreSQL:

```sql
INSERT INTO apod_data ...
ON CONFLICT (date) DO NOTHING;
```

---

## 📊 API Endpoints

### Home Page

```
GET /
```

Loads the UI.

---

### Fetch APOD Data

```
GET /apod?date=YYYY-MM-DD
```

Example:

```
/apod?date=2024-01-01
```

---

## 💡 Key Concepts Used

* REST API Integration
* JSON Parsing
* Database Connectivity
* Caching Strategy
* Conflict Handling
* Go HTTP Server
* ETL Pipeline Design

---

## 🧠 Learning Outcomes

This project helps understand:

* How **data pipelines work in real systems**
* How to **optimize API usage using caching**
* How backend and database integrate
* How to build scalable systems

---

## 🌟 Future Enhancements

* ⭐ Random APOD generator
* ⭐ Pagination / gallery view
* ⭐ User authentication
* ⭐ Cloud deployment (AWS/GCP)
* ⭐ Add analytics dashboard

---

## 📌 Conclusion

This project is a **mini data engineering system** that combines API integration, data processing, database storage, and web serving into one complete workflow.

---

## 🙌 Acknowledgment

Data provided by **NASA APOD API**
https://api.nasa.gov
