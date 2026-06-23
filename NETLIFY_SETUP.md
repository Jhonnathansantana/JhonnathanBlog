# Guía de Deploy en Netlify — JhonnathanBlog

Este documento describe los pasos para hacer deploy del blog basado en AstroPaper con Decap CMS y asistente IA en Netlify.

---

## 1. Requisitos previos

- Una cuenta en [Netlify](https://app.netlify.com/signup)
- El repositorio subido a GitHub (o GitLab / Bitbucket)
- Las variables de entorno listas (ver sección 3)

---

## 2. Importar el repositorio en Netlify

1. Ve a [app.netlify.com](https://app.netlify.com) e inicia sesión.
2. Haz clic en **Add new site → Import an existing project**.
3. Conecta tu proveedor Git (GitHub) y selecciona el repositorio del proyecto.
4. Netlify detectará automáticamente la configuración desde `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`
5. Haz clic en **Deploy site**.

> El build puede tardar 1-2 minutos en la primera ejecución.

---

## 3. Configurar variables de entorno

Después del primer deploy, configura las variables de entorno:

1. En el dashboard de Netlify, ve a **Site configuration → Environment variables**.
2. Agrega las siguientes variables:

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `OPENAI_API_KEY` | `sk-...` | API key de OpenAI (requerida para el asistente IA) |
| `OPENAI_MODEL` | `gpt-4o-mini` | Modelo OpenAI (opcional, default: `gpt-4o-mini`) |
| `ALLOWED_HOSTS` | `tudominio.com,localhost` | Hosts permitidos para la función serverless (opcional) |

3. Haz clic en **Save** y luego en **Trigger deploy → Deploy site** para aplicar los cambios.

---

## 4. Habilitar Netlify Identity + Git Gateway para Decap CMS

Decap CMS necesita autenticación para escribir en el repositorio.

### 4.1 Habilitar Netlify Identity

1. Ve a **Site configuration → Identity**.
2. Haz clic en **Enable Identity**.
3. En la sección **Registration preferences**, selecciona **Invite only** (recomendado) o **Open**.
4. En **External providers**, habilita **GitHub** si deseas login con GitHub.

### 4.2 Habilitar Git Gateway

1. En la misma página de Identity, desplázate a **Services → Git Gateway**.
2. Haz clic en **Enable Git Gateway**.
3. Autoriza a Netlify para acceder a tu repositorio de GitHub cuando se te solicite.

### 4.3 Invitar usuarios (opcional)

1. Ve a **Identity → Invite users**.
2. Ingresa el correo electrónico del usuario.
3. El usuario recibirá un enlace para crear su cuenta y acceder al CMS en `/admin/`.

---

## 5. Desplegar cambios futuros

- Cada `git push` a la rama `main` (o la rama configurada) dispara un deploy automático.
- También puedes hacer deploy manual desde el dashboard con **Trigger deploy → Deploy site**.
- Los cambios hechos desde Decap CMS se confirman automáticamente al repositorio.

---

## 6. Configurar dominio personalizado

Cuando tengas un dominio:

1. Ve a **Site configuration → Domain management → Custom domains**.
2. Ingresa tu dominio (ej: `jhonnathan.dev`) y haz clic en **Add domain**.
3. Netlify te mostrará los registros DNS que debes configurar en tu proveedor de dominio:

   ```
   Tipo: CNAME
   Nombre: www (o @)
   Valor: tu-sitio.netlify.app
   ```

4. Una vez propagado (puede tomar de 5 minutos a 24 horas), el sitio responderá en tu dominio.
5. Opcional: habilita **HTTPS** automático (Netlify lo maneja con Let's Encrypt).

6. Actualiza `public/admin/config.yml` con:
   ```yaml
   site_url: https://tudominio.com
   logo_url: https://tudominio.com/logo.svg
   ```

---

## 7. Verificación post-deploy

Después del deploy, verifica:

- ✅ `https://tusitio.netlify.app/` — sitio funcionando
- ✅ `https://tusitio.netlify.app/admin/` — Decap CMS cargando
- ✅ `https://tusitio.netlify.app/.netlify/functions/ai-assistant` — función serverless accesible (responde 405 si es GET, 200 si es POST válido)

---

## 8. Solución de problemas comunes

| Problema | Causa probable | Solución |
|----------|---------------|----------|
| Build falla | Versión de Node incorrecta | Verificar `NODE_VERSION = "22"` en `netlify.toml` |
| 404 en `/admin/` | Redirección no configurada | Verificar redirects en `netlify.toml` |
| 403 en AI assistant | Origen no permitido | Configurar `ALLOWED_HOSTS` o `SKIP_ORIGIN_CHECK=true` (solo local) |
| 500 en AI assistant | `OPENAI_API_KEY` faltante | Configurar variable en Netlify |
| Decap CMS no guarda | Git Gateway no habilitado | Revisar sección 4.2 |
| Login no funciona | Identity no configurado | Revisar sección 4.1 |