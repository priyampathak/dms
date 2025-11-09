# Digital Agency Website

A modern, responsive digital agency website built with Next.js 16, React 19, and TypeScript. Features a contact form with Google Sheets integration for lead management.

## 🚀 Features

- **Modern UI/UX** - Built with Tailwind CSS and Radix UI components
- **Contact Form** - Integrated with Google Sheets for automatic lead collection
- **Responsive Design** - Mobile-first approach, works on all devices
- **Service Pages** - Showcase your digital services
- **Dark/Light Mode** - Theme switching support
- **SEO Optimized** - Built-in Next.js optimization
- **Fast Performance** - Server-side rendering and static generation

## 📋 Pages

- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Contact (`/contact`)
- Privacy Policy (`/privacy-policy`)
- Return Policy (`/return-policy`)

## 🛠️ Technologies Used

- **Framework**: Next.js 16.0.0 (with Turbopack)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS 4.x
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Package Manager**: npm/pnpm

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd code
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration

### Google Sheets Integration

The contact form sends data to Google Sheets. To set this up:

1. Create a Google Sheet
2. Go to **Extensions → Apps Script**
3. Add the following code:

```javascript
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('Dmsheet');
    
    if (!sheet) {
      sheet = ss.insertSheet('Dmsheet');
    }
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'First Name', 'Last Name', 'Email', 'Phone', 'Message']);
    }
    
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.firstName || '',
      data.lastName || '',
      data.email || '',
      data.phone || '',
      data.message || ''
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Deploy as Web App (Execute as: Me, Access: Anyone)
5. Copy the deployment URL
6. Update `app/api/contact/route.ts` with your deployment URL

## 🏗️ Build

Create a production build:

```bash
npm run build
# or
pnpm build
```

Start the production server:

```bash
npm start
# or
pnpm start
```

## 📂 Project Structure

```
code/
├── app/                  # Next.js app directory
│   ├── api/             # API routes
│   ├── about/           # About page
│   ├── contact/         # Contact page
│   ├── services/        # Services page
│   └── ...
├── components/          # React components
│   ├── ui/             # UI components (Radix)
│   ├── navigation.tsx  # Navigation component
│   └── footer.tsx      # Footer component
├── lib/                # Utilities
├── public/             # Static assets
└── styles/             # Global styles
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

- **Netlify**: Connect your GitHub repo
- **AWS Amplify**: Deploy from GitHub
- **Railway**: Connect repository and deploy

## 📝 Environment Variables

No environment variables are required for basic functionality. The Google Sheets URL is hardcoded in the API route for simplicity.

For production, consider moving sensitive URLs to environment variables:

```env
NEXT_PUBLIC_GOOGLE_SHEETS_URL=your_deployment_url
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📧 Contact

For inquiries, reach out via the contact form or:
- Email: hello@clareweb.ie
- Phone: +353 89 270 4388

---

Built with ❤️ using Next.js and React

