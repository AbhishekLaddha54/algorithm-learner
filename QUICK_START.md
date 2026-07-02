# Quick Start Guide

## 1 minute setup

### 1. Get API Key (2 minutes)

1. Go to https://aistudio.google.com/apikey
2. Sign in with Google
3. Click "Create API key"
4. Copy the key

### 2. Configure App (1 minute)

Create `.env.local` in the project root:

```
GEMINI_API_KEY=paste_your_key_here
```

### 3. Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## Using the App

1. **Paste code** or describe an algorithm
2. **Choose difficulty** (Beginner/Intermediate/Advanced)
3. **Select question count** (3, 5, 8, or 10)
4. **Click "Generate Quiz"**
5. **Answer questions** one at a time
6. **Review results** with explanations
7. **View history** to track progress

---

## Example to Try

Paste this code and generate a quiz:

```python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1
```

---

## Need Help?

- **App not starting?** Check `.env.local` has your API key
- **Quiz generation error?** Your API key might be invalid
- **History not saving?** Ensure cookies/localStorage is enabled
- **Rate limit hit?** Wait a few minutes and try again

See `README.md` for detailed documentation.
