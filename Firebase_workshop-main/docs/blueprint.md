# **App Name**: CharacterChat

## Core Features:

- Character Context Input: Text input field at the top of the app where the user can type a book character's name. This input sets the context for the Gemini AI model.
- AI Chat Generation: Leverage the Gemini API to generate chat responses based on the character entered by the user. The system prompt will be 'You are [Character Name]. You must respond to the user by adopting the personality, tone, and knowledge of this character from their original book series. Stay in character at all times.' This persona will be injected by the application as a tool for Gemini.
- Dynamic Prompting: Dynamically create the system prompt for the Gemini API based on the character name input by the user. The application acts as a tool for helping Gemini remember the context.
- User Message Display: Display user messages in the chat interface with clear visual distinction.
- Character Message Display: Display AI-generated character messages in the chat interface with clear visual distinction.
- Chat Input: Text input field at the bottom for the user to type their message and a 'Send' button.
- Loading Indicator: Show a loading indicator while waiting for the AI response to improve user experience.

## Style Guidelines:

- Background color: Light gray (#F0F0F0) to provide a clean, neutral backdrop.
- Primary color: Soft blue (#64B5F6) for user messages to indicate clarity and approachability.
- Accent color: Light orange (#FFB74D) for AI character messages to suggest warmth and character.
- Body and headline font: 'Inter' sans-serif for clear readability in both headings and body text.
- Use a modern, mobile-friendly layout with clear distinctions between user and character messages.
- Subtle animations for loading indicators and message transitions to enhance user experience.
- Code font: 'Source Code Pro' monospace font for any inline code examples (should they arise), separate from headline and body.