# Demo: CSV-to-Website Generator

## ✅ System is Working!

### What Was Built

A Node.js tool that reads a CSV file and generates individual React websites for each row.

### Generated Websites

Currently in `/build` folder:
- ✅ **foodexpress.com** - Phone: 01712345678 | Hero: "Quick delivery service in dhaka."
- ✅ **techhubbd.com** - Phone: 01898765432 | Hero: "Fast delivery service in dhaka."
- ✅ **bookbazaar.com** - Phone: 01911223344 | Hero: "Quick delivery service in dhaka."
- ✅ **shopify.com** - Phone: 01555666777 | Hero: "Fast delivery service in dhaka."

### Key Features Demonstrated

1. **✅ Spin Syntax Processing**
   - Template: `[[ Quick | Fast | Speedy ]] delivery service in dhaka.`
   - Each site randomly selects one option
   - Results: "Quick", "Fast", "Fast", "Fast" (different each time you generate)

2. **✅ Template Variable Replacement**
   - `{{ phone }}` → Actual phone from CSV
   - `{{ address }}` → Actual address from CSV

3. **✅ Individual React Apps**
   - Each domain gets a complete standalone React application
   - Each has its own `package.json`, `vite.config.js`, etc.
   - Can be run independently with `npm install && npm run dev`

### How to Use

```bash
# 1. Edit websites.csv to add/modify websites
nano websites.csv

# 2. Generate the websites
node scripts/generator.js

# 3. Navigate to any generated site
cd build/foodexpress.com

# 4. Install dependencies
npm install

# 5. Run the development server
npm run dev
```

### File Structure

```
workspace/
├── websites.csv              # Input: CSV with website data
├── scripts/
│   └── generator.js          # Generator script
├── build/                    # Output: Generated websites
│   ├── foodexpress.com/
│   │   ├── src/
│   │   │   ├── App.jsx       # Processed template
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── index.html
│   │   ├── package.json
│   │   └── vite.config.js
│   ├── techhubbd.com/
│   ├── bookbazaar.com/
│   └── shopify.com/
└── README.md
```

### Template System

The generator uses a simple but powerful template system:

**Input Template (in generator script):**
```jsx
<h1>[[ Quick | Fast | Speedy ]] delivery service in dhaka.</h1>
<p>Phone: {{ phone }}</p>
<p>Address: {{ address }}</p>
```

**Output (foodexpress.com):**
```jsx
<h1>Quick delivery service in dhaka.</h1>
<p>Phone: 01712345678</p>
<p>Address: House 12, Road 5, Banani, Dhaka</p>
```

### Next Steps

To customize the template:
1. Edit `scripts/generator.js`
2. Modify the `reactTemplate['src/App.jsx']` function
3. Add more template variables or spin syntax
4. Run `node scripts/generator.js` to regenerate

### Notes

- ✅ All websites generated successfully
- ✅ Spin syntax works (random selection per site)
- ✅ Template variables replaced correctly
- ✅ Each site is a complete, runnable React app
- ✅ Adding new websites is as simple as adding a CSV row
