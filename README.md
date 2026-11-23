1. Complete the backend README.md: `mkcert localhost 127.0.0.1` to create `localhost+1-key.pem` and `localhost+1.pem`
2. run `pnpm install` in both backend and frontend folders
3. In 1 terminal in the backend folder, run `node server.ts`
4. In separate terminal in the frontend folder, run `pnpm dev`
5. Open https://localhost:5173/obs.html?debug=true
6. In 3rd terminal in the frontend folder, run `node test-event.ts`
