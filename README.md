# Book Review Application - Setup & Testing Guide

## Step 1: Fork the original repo (for Question 1)

1. Go to: https://github.com/ibm-developer-skills-network/expressBookReview
2. Click "Fork" (top right). This creates YOUR copy, e.g.
   `https://github.com/YOUR_USERNAME/expressBookReview`

## Step 2: Put this code into your forked repo

1. Clone your fork:
   ```
   git clone https://github.com/YOUR_USERNAME/expressBookReview.git
   ```
2. Copy all files from this project (index.js, general.js, router/ folder,
   package.json) into that cloned folder. Replace the existing files.
3. Push it:
   ```
   cd expressBookReview
   git add .
   git commit -m "Complete book review app"
   git push origin main
   ```

## Step 3: Install and run

```
npm install
node index.js
```
Server runs at: http://localhost:5000

## Step 4: cURL commands for Questions 1-10

Run these in a NEW terminal (keep the server running in the other one).
Save each command + its output into the file name given.

### Q1 - githubrepo (proves your repo is a fork)
```
curl -s https://api.github.com/repos/YOUR_USERNAME/expressBookReview
```
Look for `"fork": true` and `"full_name"` of the parent in the JSON output.

### Q2 - getallbooks
```
curl -s http://localhost:5000/
```

### Q3 - getbooksbyISBN
```
curl -s http://localhost:5000/isbn/1
```

### Q4 - getbooksbyauthor
```
curl -s http://localhost:5000/author/Jane%20Austen
```

### Q5 - getbooksbytitle
```
curl -s http://localhost:5000/title/Fairy%20tales
```

### Q6 - getbookreview (initial review, will be empty {} since no review yet)
```
curl -s http://localhost:5000/review/1
```

### Q7 - register
```
curl -s -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"nice123","password":"mypassword"}'
```

### Q8 - login (save cookies so the next step works)
```
curl -s -X POST http://localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -d '{"username":"nice123","password":"mypassword"}' \
  -c cookies.txt
```

### Q9 - reviewadded (must use the SAME cookies.txt from login)
```
curl -s -X PUT "http://localhost:5000/customer/auth/review/1?review=Amazing%20book" \
  -b cookies.txt
```

### Q10 - deletereview (must use the SAME cookies.txt)
```
curl -s -X DELETE http://localhost:5000/customer/auth/review/1 \
  -b cookies.txt
```

## Step 5: Question 11 - general.js URL

After you push everything to GitHub, the answer is:
```
https://github.com/YOUR_USERNAME/expressBookReview/blob/main/general.js
```

## Notes
- Replace YOUR_USERNAME everywhere with your actual GitHub username.
- Keep `node index.js` running in one terminal while you run curl commands
  in another terminal.
- For each question, copy BOTH the curl command you typed AND the JSON
  output you got, into a plain text file with the exact name asked
  (e.g. "getallbooks", no .txt needed unless the form requires it).
