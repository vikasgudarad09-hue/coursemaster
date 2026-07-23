# Course Platform UI Prototype

A modern, responsive React template for a video course platform. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Sales Screen (VSL):** High-converting video sales letter layout with course details and a sticky CTA.
- **Checkout Flow:** Simulated checkout process with multiple payment options (Card, PayPal, UPI) and user information capture.
- **Student Dashboard:** Progress tracking, module overview, and easy access to lessons.
- **Video Player:** Dedicated lesson viewer with course navigation, completion toggling, and a student discussion/comment section.
- **User Profile:** Manage display name, profile picture, view enrollment history, milestones, and download course completion certificates.
- **Authentication UI:** Mock email/phone OTP login flow.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Unzip the downloaded file and navigate to the project directory in your terminal:
   ```bash
   cd course-platform-template
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

## Customization

- **Course Data:** All course content, pricing, and lessons are driven by `/src/data.ts`. Modify this file to update the course curriculum and copy.
- **Styling:** The template uses Tailwind CSS. You can easily adjust colors, spacing, and typography by modifying the utility classes in the component files (`/src/components/*`).
- **Logic:** State management is currently handled locally in `/src/App.tsx` and individual components. To integrate with a real backend (e.g., Firebase, Supabase, Stripe), you will need to replace the mock `setTimeout` functions with actual API calls.

## Integrating a Backend

This template is a UI prototype. To make it fully functional, you should:
1. Connect an authentication provider (like Firebase Auth or Supabase Auth) in `LoginScreen.tsx` and `CheckoutScreen.tsx`.
2. Connect a payment gateway (like Stripe or LemonSqueezy) in `CheckoutScreen.tsx`.
3. Fetch real course data and save user progress to a database (like Firestore or PostgreSQL).

## License

[Insert your license terms here - e.g., MIT, Personal Use, Commercial Use]
