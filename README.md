# Instagram Hashtag Generator

A modern, responsive web application built with Angular, Tailwind CSS, and PrimeNG that generates Instagram hashtags and captions from uploaded images using AI.

## Features

- 🔐 **Authentication System**: Secure login and registration
- 🌙 **Dark/Light Mode**: Toggle between themes with system preference detection
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🖼️ **Image Upload**: Drag & drop or click to upload multiple images
- 🏷️ **AI-Powered Hashtags**: Generate relevant hashtags from uploaded images
- 📝 **Caption Generation**: Get AI-generated captions for your posts
- 📋 **Copy to Clipboard**: Easy copying of generated content
- 🎨 **Modern UI**: Beautiful interface with Instagram-inspired design

## Tech Stack

- **Frontend**: Angular 19
- **Styling**: Tailwind CSS
- **UI Components**: PrimeNG
- **Icons**: PrimeIcons
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd AiInstaCaptionGenterator
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## API Endpoints

The application expects the following backend API endpoints:

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Posts

- `POST /api/posts` - Upload images and generate hashtags/captions

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── login/
│   │   │   ├── login.component.ts
│   │   │   ├── login.component.html
│   │   │   └── login.component.scss
│   │   ├── signup/
│   │   │   ├── signup.component.ts
│   │   │   ├── signup.component.html
│   │   │   └── signup.component.scss
│   │   └── posts/
│   │       ├── posts.component.ts
│   │       ├── posts.component.html
│   │       └── posts.component.scss
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── posts.service.ts
│   │   └── theme.service.ts
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.scss
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.scss
└── main.ts
```

## Key Features Implementation

### Authentication Service

- JWT token management
- User session persistence
- Automatic login state restoration

### Theme Service

- Dark/light mode toggle
- System preference detection
- Theme persistence in localStorage

### Posts Service

- Image upload handling
- FormData creation for multipart requests
- Error handling and response processing

### Components

#### Login Component

- Form validation
- Error message display
- Loading states
- Navigation to signup

#### Signup Component

- Password confirmation validation
- Minimum password length requirement
- Form validation
- Navigation to login

#### Posts Component

- Drag & drop file upload
- Multiple image selection
- Image preview with remove functionality
- Generated content display
- Copy to clipboard functionality

## Styling

The application uses Tailwind CSS with custom components:

- `.btn-primary` - Primary action buttons
- `.btn-secondary` - Secondary action buttons
- `.card` - Card containers
- `.input-field` - Form input fields
- `.instagram-gradient` - Instagram brand gradient

## Development

### Building for Production

```bash
npm run build
```

### Running Tests

```bash
npm test
```

### Code Formatting

```bash
npm run format
```

## Environment Configuration

Create an `environment.ts` file in `src/environments/` to configure API endpoints:

```typescript
export const environment = {
  production: false,
  apiUrl: "http://localhost:3000/api",
};
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
