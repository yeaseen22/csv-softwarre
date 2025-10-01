# Usage Guide

## Quick Start

1. **Edit the CSV file** (`websites.csv`) with your website data
2. **Run the generator**: `node scripts/generator.js`
3. **Navigate to a generated site**: `cd build/foodexpress.com`
4. **Install dependencies**: `npm install`
5. **Start the development server**: `npm run dev`

## How It Works

### Input: CSV File
The `websites.csv` file contains one row per website:

```csv
domain,title,description,phone,address
foodexpress.com,Food Express,Delicious meals delivered fast,01712345678,"House 12, Road 5, Banani, Dhaka"
```

### Processing
The generator script:
1. Reads each row from the CSV
2. Processes **spin syntax** `[[ option1 | option2 | option3 ]]` - randomly selects one option
3. Replaces **template variables** `{{ phone }}` and `{{ address }}` with actual CSV data
4. Creates a complete React app for each domain in `/build/{domain}/`

### Output Structure
```
/build
  /foodexpress.com
    /src
      App.jsx          (with processed template)
      main.jsx
      index.css
    index.html
    package.json
    vite.config.js
  /techhubbd.com
    ... (same structure)
  /bookbazaar.com
    ... (same structure)
```

## Template Features

### Spin Syntax
Use double brackets with pipe-separated options for random selection:
```
[[ Quick | Fast | Speedy ]] delivery service
```
Each time you generate, one option is randomly chosen.

### Template Variables
Use double curly braces to insert CSV data:
```jsx
<p>Phone: {{ phone }}</p>
<p>Address: {{ address }}</p>
```

## Example Generated Output

**Input Template:**
```jsx
<h1>[[ Quick | Fast | Speedy ]] delivery service in dhaka.</h1>
<p>Phone: {{ phone }}</p>
<p>Address: {{ address }}</p>
```

**Generated Output (foodexpress.com):**
```jsx
<h1>Quick delivery service in dhaka.</h1>
<p>Phone: 01712345678</p>
<p>Address: House 12, Road 5, Banani, Dhaka</p>
```

## Adding New Websites

Simply add a new row to `websites.csv` and run the generator again:

```csv
domain,title,description,phone,address
newsite.com,New Site,Description,01234567890,"Address here"
```

Then run:
```bash
node scripts/generator.js
```

A new folder `build/newsite.com` will be created.

## Testing Generated Sites

Each generated site is a standalone React application:

```bash
cd build/foodexpress.com
npm install
npm run dev
```

The site will run on `http://localhost:5000`

## Notes

- Each generated app is completely independent
- The spin syntax selection is randomized at generation time
- To regenerate with different spin selections, run the generator again
- Generated sites use Vite + React with minimal styling
