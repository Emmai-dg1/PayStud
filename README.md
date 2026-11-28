# PayStud web

React + Vite. Runs on mock data until the backend URL is set.
The public preview leads to sign-in and registration screens. Authentication is not connected yet; the separate demo entry opens mock app data without creating or verifying an account. The course catalog will be filled in after the subject list is provided.
Use the moon/sun button to switch themes; your choice is saved in this browser.

    npm install
    npm run dev

The dev server opens your default browser. In VS Code, press F5 and choose
**PayStud: Chrome** to start the server and launch a Chrome debugging session.

The local URL is for your laptop; use the network URL on your phone (same Wi-Fi).

## Connecting the backend
1. Copy `.env.example` to `.env` and set `VITE_API_URL`.
2. Open `src/api.js`. Fix the paths and response shapes marked TODO.
3. Replace `fundEscrow`, `releaseEscrow`, `refundEscrow` with Anchor calls using the program IDL and Program ID.
4. Add wallet connect (`@solana/wallet-adapter-react`) before the escrow calls.
