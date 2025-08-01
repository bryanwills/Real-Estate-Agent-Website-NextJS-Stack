# Real Estate Website - Next.js Showcase

This is a [Next.js](https://nextjs.org) project showcasing a comprehensive real estate website with modern features and responsive design. Built with TypeScript, Tailwind CSS, and modern React patterns.

## 🏠 Key Features

### Property Search System
- **Advanced Property Search** with filtering by location, price, bedrooms, and bathrooms
- **Responsive Property Grid** with list and grid view options
- **Property Detail Modals** with comprehensive information display
- **Featured Properties Section** on homepage
- **Sorting and Filtering** capabilities

### Mortgage Calculator
- **Basic Mortgage Calculator** with real-time calculations
- **Advanced Calculator** with early payoff analysis
- **Interactive Charts** showing loan balance over time
- **Credit Score Integration** for different rate scenarios

### AI Chatbot
- **Intelligent Customer Service** with context-aware responses
- **Conversation Persistence** across sessions
- **Real Estate Focused** responses and guidance
- **Seamless Integration** across all pages
- **Multiple AI Provider Support** (OpenRouter, OpenAI, Claude, Gemini)
- **Customizable Responses** for your business needs

### Modern Design
- **Responsive Design** optimized for all devices
- **Dark/Light Mode** toggle functionality
- **Modern UI Components** with smooth animations
- **Accessibility Features** throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 22.0.0 or higher
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bryanwills/Real-Estate-Agent-Website-NextJS-Stack.git
   cd Real-Estate-Agent-Website-NextJS-Stack
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Update the following variables in `.env.local`:
   ```
   # Google Maps API Key (Optional - for map integration)
   # Get your API key from: https://console.cloud.google.com/
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key

   # AI Chatbot API Key (Choose one provider)
   # Option 1: OpenRouter (Recommended - supports multiple AI models)
   # Get your API key from: https://openrouter.ai/
   OPENROUTER_API_KEY=your_openrouter_api_key

   # Option 2: OpenAI (Direct OpenAI API)
   # Get your API key from: https://platform.openai.com/
   # OPENAI_API_KEY=your_openai_api_key

   # Option 3: Anthropic Claude
   # Get your API key from: https://console.anthropic.com/
   # ANTHROPIC_API_KEY=your_anthropic_api_key

   # Option 4: Google Gemini
   # Get your API key from: https://makersuite.google.com/
   # GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the website.

## 🛠️ Technical Stack

- **Framework**: Next.js 15.3.5 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Testing**: Jest, Playwright
- **Linting**: ESLint, Prettier

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── properties/        # Property search page
│   └── testimonials/      # Testimonials page
├── components/            # React components
│   ├── AIChatbot.tsx     # AI chatbot component
│   ├── MortgageCalculator.tsx # Mortgage calculator
│   ├── PropertySearchPage.tsx # Property search interface
│   └── ...               # Other components
└── styles/               # Global styles
```

## 🧪 Testing

```bash
# Run unit tests
pnpm test

# Run integration tests
pnpm test:integration

# Run E2E tests
pnpm test:e2e

# Run tests with coverage
pnpm test:coverage
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/bryanwills/Real-Estate-Agent-Website-NextJS-Stack)

**One-click deployment:**
1. Click the "Deploy with Vercel" button above
2. Sign in to Vercel (or create an account)
3. Configure your project settings
4. Add environment variables (see below)
5. Deploy!

**Manual deployment:**
1. Fork or clone this repository
2. Connect your GitHub repository to Vercel
3. Set up environment variables in Vercel dashboard
4. Deploy automatically on push to main branch

**Required Environment Variables:**
```
# Google Maps API Key (Optional - for map integration)
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# AI Chatbot API Key (Choose one provider)
# Option 1: OpenRouter (Recommended - supports multiple AI models)
OPENROUTER_API_KEY=your_openrouter_api_key

# Option 2: OpenAI (Direct OpenAI API)
# OPENAI_API_KEY=your_openai_api_key

# Option 3: Anthropic Claude
# ANTHROPIC_API_KEY=your_anthropic_api_key

# Option 4: Google Gemini
# GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key
```

### Other Platforms
The project is configured for deployment on any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📝 Customization

### Branding
- Update company name in components
- Replace logo in `/public/logo.svg`
- Modify color scheme in `tailwind.config.js`

### Content
- Update property data in API routes
- Modify testimonials and about content
- Customize chatbot responses

### Features
- Add new property search filters
- Extend mortgage calculator features
- Integrate with real estate APIs

## 🤖 AI Chatbot Configuration

The website includes an intelligent AI chatbot that can be configured to work with multiple AI providers:

### Supported AI Providers
1. **OpenRouter** (Recommended) - Access to multiple AI models including GPT-4, Claude, and more
2. **OpenAI** - Direct access to GPT models
3. **Anthropic Claude** - Advanced AI assistant
4. **Google Gemini** - Google's AI model

### Setup Instructions
1. Choose your preferred AI provider
2. Sign up for an API key at the provider's website
3. Add the API key to your `.env.local` file
4. The chatbot will automatically use the provided API key

### Customization
- Update company information in `src/components/AIChatbot.tsx`
- Modify system prompts in `src/app/api/chat/route.ts`
- Adjust conversation persistence settings
- Customize response styles and branding

### API Key Sources
- **OpenRouter**: https://openrouter.ai/
- **OpenAI**: https://platform.openai.com/
- **Anthropic**: https://console.anthropic.com/
- **Google Gemini**: https://makersuite.google.com/

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with Next.js and React
- Styled with Tailwind CSS
- Icons from Lucide React
- Charts from Recharts
- Testing with Jest and Playwright

---

**Note**: This is a showcase project demonstrating modern web development practices for real estate websites. Replace placeholder content and API keys with your actual data before deploying to production.
