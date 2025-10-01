# CSV to Website Generator

A tool that generates individual React websites from CSV data.

## How it works

1. Edit `websites.csv` with your website data (domain, title, description, phone, address)
2. Run `npm start` to generate individual React apps in the `/build` folder
3. Each generated app is a complete, standalone React application

## CSV Format

```csv
domain,title,description,phone,address
foodexpress.com,Food Express,Delicious meals delivered fast,01712345678,"House 12, Road 5, Banani, Dhaka"
```

## Template Features

- **Spin Syntax**: Use `[[ option1 | option2 | option3 ]]` for random text selection
- **Variables**: Use `{{ phone }}` and `{{ address }}` for CSV data replacement

## Running Generated Websites

After running `npm start`, navigate to any generated website:

```bash
cd build/foodexpress.com
npm install
npm run dev
```

The website will be available at http://localhost:5000
