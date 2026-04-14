# 🚗 Compare-O-Car

Compare-O-Car is a premium car comparison portal. This guide will help you get it running faster than a Ferrari!

## 🐒 Prerequisites
1.  **Python 3.10+** (If you don't have it, go get it)
2.  **Node.js & npm** (To run the fancy frontend)

---

## 🛠️ Step 1: Backend Setup (The Brain)

1.  **Open a terminal** and go to the backend folder:
    ```bash
    cd backend
    ```
2.  **Install the magic ingredients**:
    ```bash
    pip install -r requirements.txt
    ```
3.  **Seed the database** (This adds the cars and images):
    ```bash
    python seed.py
    ```
4.  **Start the server**:
    ```bash
    uvicorn main:app --reload
    ```
    *The brain is now alive at `http://127.0.0.1:8000`*

---

## 🎨 Step 2: Frontend Setup (The Beauty)

1.  **Open a NEW terminal** and go to the frontend folder:
    ```bash
    cd frontend
    ```
2.  **Install the visual stuff**:
    ```bash
    npm install
    ```
3.  **Launch the website**:
    ```bash
    npm run dev
    ```
    *The beauty is now alive at the URL shown in your terminal (usually `http://localhost:5173`)*

---

## 🚀 How to Use
- **Explore**: Browse the homepage to see car cards and filters.
- **Compare**: Add cars to your comparison list and see them side-by-side.
- **Calculate**: Go to a car's detail page to use the **EMI Calculator**.
- **Admin**: Go to the Admin page to add your own dream cars to the list.

**That's it! You're now a car portal owner.** 🍌
