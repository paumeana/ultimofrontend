
# Fix aplicado: URLs de API sin `//`

- Se normaliza `VITE_API_BASE` y el armado de rutas en `src/services/apiAuth.js` y `src/services/apiTasks.js`.
- Ahora **da igual** si en `.env` ponés la base con o sin `/` al final — nunca se formarán rutas con `//` (ej: `...com//auth/register`).

## Pasos de despliegue
1. Verificá `.env` en `frontend/.env`:
   ```
   VITE_API_BASE=https://curso-backend-ec2k.onrender.com
   ```
2. Ejecutá:
   ```bash
   npm install
   npm run dev   # local
   ```
3. En Vercel → Environment Variables: `VITE_API_BASE` con la misma URL.
4. Deploy normal (build `vite build`, output `dist`).

