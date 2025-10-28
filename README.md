# QR Code Generator

A modern, responsive web application for generating beautiful QR codes with customizable options.

## Features

- ✨ **Easy to use**: Simple interface for generating QR codes from text or URLs
- 🎨 **Customizable**: Adjust size, colors, margins, and error correction levels
- 📱 **Responsive**: Works perfectly on desktop and mobile devices
- 💾 **Download & Copy**: Save QR codes as PNG files or copy to clipboard
- 🚀 **Fast**: Built with React and Vite for optimal performance
- 🎯 **Modern UI**: Beautiful design with Tailwind CSS

## Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **QRCode.js** - QR code generation library
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd qr-code-generator
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` folder.

## Usage

1. **Enter Content**: Type any text, URL, or content in the input field
2. **Customize Options**: Click "Show" in the Options section to customize:
   - Size (128px to 512px)
   - Margin (0px to 8px)
   - Dark and light colors
   - Error correction level
3. **Generate**: Click "Generate QR Code" to create your QR code
4. **Download or Copy**: Use the buttons to save or copy your QR code

## QR Code Options

### Error Correction Levels

- **L (Low)**: 7% recovery capacity - Smallest size, least robust
- **M (Medium)**: 15% recovery capacity - Good balance (default)
- **Q (Quartile)**: 25% recovery capacity - Better for printing
- **H (High)**: 30% recovery capacity - Most robust, largest size

### Color Customization

- **Dark Color**: The main QR code pattern color
- **Light Color**: The background color
- Use the color picker or enter hex color codes

## Project Structure

```
qr-code-generator/
├── public/
│   └── qr-icon.svg          # Favicon
├── src/
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles and Tailwind
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Customization

### Adding New Features

The application is built with a modular structure, making it easy to add new features:

- Add new QR code options in the `QRCodeOptions` interface
- Extend the options state and UI components
- Implement new export formats or sharing options

### Styling

The application uses Tailwind CSS with custom component classes defined in `src/index.css`. You can:

- Modify the color scheme in `tailwind.config.js`
- Add new component classes in `src/index.css`
- Customize the gradient backgrounds and shadows

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve this project.

---

**Happy QR Code Generating! 🎉**
