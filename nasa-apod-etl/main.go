package main

import (
	"io"
	"log"
	"net/http"
)

// 🔑 Replace with your NASA API key from https://api.nasa.gov/
const apiKey = "73lUaz4oySvcBqwMEhe6gQzyKdjYlmOMNFJjqD3f" // DEMO_KEY works but is rate-limited (30 req/hour)

func home(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "templates/index.html")
}

func getAPOD(w http.ResponseWriter, r *http.Request) {
	date := r.URL.Query().Get("date")

	// ✅ FIX: Build URL properly — always include api_key
	url := "https://api.nasa.gov/planetary/apod?api_key=" + apiKey

	if date != "" {
		url += "&date=" + date
	}

	// ✅ FIX: Use http.Get and handle errors explicitly
	resp, err := http.Get(url)
	if err != nil {
		log.Println("NASA API call failed:", err)
		http.Error(w, `{"error":{"message":"Failed to reach NASA API"}}`, http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		log.Println("Failed to read NASA response body:", err)
		http.Error(w, `{"error":{"message":"Failed to read NASA response"}}`, http.StatusInternalServerError)
		return
	}

	// ✅ Always set Content-Type so browser parses it as JSON
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(resp.StatusCode) // Forward NASA's status code
	w.Write(body)
}

func main() {
	http.HandleFunc("/", home)
	http.HandleFunc("/apod", getAPOD)

	// Serve static files (CSS, JS) from /static/ folder
	http.Handle("/static/",
		http.StripPrefix("/static/",
			http.FileServer(http.Dir("static"))))

	log.Println("✅ Server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}

// package main

// import (
// 	"database/sql"
// 	"encoding/json"
// 	"io"
// 	"log"
// 	"net/http"

// 	_ "github.com/lib/pq"
// )

// // ─── CONFIG ──────────────────────────────────────────────────────────────────

// const apiKey = "73lUaz4oySvcBqwMEhe6gQzyKdjYlmOMNFJjqD3f" // 🔑 Replace with your key

// // 🔧 Replace with your PostgreSQL credentials
// const connStr = "host=localhost port=5432 user=postgres password=Jesusblessme@13 dbname=nasa_apod sslmode=disable"

// // ─── APOD STRUCT (Transform layer) ───────────────────────────────────────────

// type APOD struct {
// 	Title       string `json:"title"`
// 	Date        string `json:"date"`
// 	Explanation string `json:"explanation"`
// 	MediaType   string `json:"media_type"`
// 	URL         string `json:"url"`
// 	HDURL       string `json:"hdurl"`
// }

// // ─── DATABASE ─────────────────────────────────────────────────────────────────

// var db *sql.DB

// func initDB() {
// 	var err error
// 	db, err = sql.Open("postgres", connStr)
// 	if err != nil {
// 		log.Fatal("❌ Failed to open DB:", err)
// 	}
// 	if err = db.Ping(); err != nil {
// 		log.Fatal("❌ Cannot connect to PostgreSQL:", err)
// 	}
// 	log.Println("✅ Connected to PostgreSQL")

// 	// Auto-create table if it doesn't exist
// 	_, err = db.Exec(`
// 		CREATE TABLE IF NOT EXISTS apod_data (
// 			id         SERIAL PRIMARY KEY,
// 			date       DATE UNIQUE,
// 			title      TEXT,
// 			explanation TEXT,
// 			media_type TEXT,
// 			url        TEXT
// 		)
// 	`)
// 	if err != nil {
// 		log.Fatal("❌ Failed to create table:", err)
// 	}
// 	log.Println("✅ Table ready")
// }

// // LOAD step — insert APOD into PostgreSQL
// func saveAPOD(apod APOD) {
// 	imageURL := apod.HDURL
// 	if imageURL == "" {
// 		imageURL = apod.URL
// 	}

// 	_, err := db.Exec(`
// 		INSERT INTO apod_data (date, title, explanation, media_type, url)
// 		VALUES ($1, $2, $3, $4, $5)
// 		ON CONFLICT (date) DO NOTHING
// 	`, apod.Date, apod.Title, apod.Explanation, apod.MediaType, imageURL)

// 	if err != nil {
// 		log.Println("⚠️ DB insert error:", err)
// 	} else {
// 		log.Println("💾 Saved to DB:", apod.Date, "-", apod.Title)
// 	}
// }

// // ─── ROUTES ──────────────────────────────────────────────────────────────────

// func home(w http.ResponseWriter, r *http.Request) {
// 	http.ServeFile(w, r, "templates/index.html")
// }

// // EXTRACT step — fetch from NASA API, then Transform + Load
// func getAPOD(w http.ResponseWriter, r *http.Request) {
// 	date := r.URL.Query().Get("date")

// 	url := "https://api.nasa.gov/planetary/apod?api_key=" + apiKey
// 	if date != "" {
// 		url += "&date=" + date
// 	}

// 	log.Println("🌐 Fetching NASA API:", url)

// 	resp, err := http.Get(url)
// 	if err != nil {
// 		log.Println("❌ NASA API request failed:", err)
// 		http.Error(w, `{"error":{"message":"Could not reach NASA API"}}`, 500)
// 		return
// 	}
// 	defer resp.Body.Close()

// 	body, err := io.ReadAll(resp.Body)
// 	if err != nil {
// 		http.Error(w, `{"error":{"message":"Failed to read response"}}`, 500)
// 		return
// 	}

// 	// TRANSFORM — parse JSON into APOD struct
// 	var apod APOD
// 	if err := json.Unmarshal(body, &apod); err != nil || apod.MediaType == "" {
// 		// NASA returned an error object — forward it as-is
// 		w.Header().Set("Content-Type", "application/json")
// 		w.WriteHeader(resp.StatusCode)
// 		w.Write(body)
// 		return
// 	}

// 	// LOAD — save to PostgreSQL in background (won't slow down UI)
// 	go saveAPOD(apod)

// 	// Send JSON to frontend
// 	w.Header().Set("Content-Type", "application/json")
// 	w.Write(body)
// }

// // ─── MAIN ────────────────────────────────────────────────────────────────────

// func main() {
// 	initDB()

// 	http.HandleFunc("/", home)
// 	http.HandleFunc("/apod", getAPOD)
// 	http.Handle("/static/",
// 		http.StripPrefix("/static/",
// 			http.FileServer(http.Dir("static"))))

// 	log.Println("🚀 Server running → http://localhost:8080")
// 	log.Fatal(http.ListenAndServe(":8080", nil))
// }
