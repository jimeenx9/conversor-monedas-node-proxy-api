# 💱 Calculadora de Intercambio de Moneda  
### Backend con Node.js + Express + Axios · Frontend con HTML, CSS y JS

---

## 🧩 ¿Qué es este proyecto?

Este proyecto es una **aplicación full stack** que permite convertir de una moneda a otra en tiempo real usando una **API externa de tipos de cambio**.

Se divide en dos partes:

- 🖧 **Backend (Node.js + Express)**  
  - Actúa como **servidor proxy** frente a la API externa (ExchangeRate API).
  - Protege la **API key** usando variables de entorno.
  - Resuelve problemas de **CORS** entre el navegador y la API externa.
  - Expone un endpoint `/convert` que acepta parámetros `base` y `target`.

- 🖥️ **Frontend (HTML + CSS + JS)**  
  - Interfaz gráfica donde el usuario selecciona:
    - Moneda origen
    - Moneda destino
    - Cantidad a convertir
  - Llama al backend con `fetch()` y muestra:
    - El tipo de cambio
    - El resultado de la conversión
  - Incluye un botón **“Intercambiar”** que cambia las monedas de sitio automáticamente.

---

## 🎯 Objetivos de aprendizaje

Con este proyecto se trabajan conceptos muy importantes:

- ✔ Diferencia entre **frontend** y **backend**
- ✔ Creación de un servidor con **Express**
- ✔ Consumo de APIs externas con **Axios**
- ✔ Uso de **variables de entorno** con `dotenv`
- ✔ Solución de problemas de **CORS** con `cors`
- ✔ Diseño de una interfaz con HTML + CSS
- ✔ Uso de `fetch()` y **promesas/async-await** en el frontend
- ✔ Arquitectura tipo **Cliente → Servidor → API externa → Servidor → Cliente**

---

## 🛠️ Tecnologías utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)

### Backend

---

### 🟩 Node.js 
- [Node.js](https://nodejs.org/)


**¿Qué es?**

Un entorno de ejecución que permite ejecutar JavaScript **fuera del navegador**, normalmente en servidores.

**¿Para qué lo usamos aquí?**

- Para crear nuestro propio **servidor backend**.
- Para poder llamar APIs externas desde un entorno seguro.
- Para servir como “puente” entre el frontend y la API de divisas.

---

### 🚏 Express
- [Express](https://expressjs.com/)

**¿Qué es?**

Un framework minimalista para construir servidores y APIs en Node.js.

**¿Por qué lo usamos?**

- Para crear rutas como `/convert`.
- Para gestionar peticiones HTTP (GET en este proyecto).
- Para iniciar un servidor que escucha en un puerto (ej: 4000).

**Ventaja:**

Nos permite montar un backend completo con muy pocas líneas de código.

---

### 📡 Axios
- [Axios](https://axios-http.com/)

**¿Qué es?**

Una librería para hacer peticiones HTTP de forma sencilla (GET, POST, etc.).

**¿Por qué lo usamos?**

- Para llamar a la **API real** de ExchangeRate de manera limpia y elegante.
- Maneja mejor errores y respuestas que `fetch()` cuando trabajamos en Node.
- Permite tratar JSON automáticamente.

**Ejemplo:**

```jsx
const response = await axios.get(URL);

```

---

### 🔐 dotenv
- [dotenv](https://github.com/motdotla/dotenv)

**¿Qué es?**

Una librería para cargar **variables de entorno** desde un archivo `.env`.

**¿Por qué lo usamos?**

- Para guardar cosas sensibles como la **API KEY**.
- Para no subir esta clave privada a GitHub.
- Para que el servidor lea `PORT` y configuraciones sin escribirlas en el código.

**Ejemplo:**

```
API_KEY="abcdef12345"
PORT=4000

```

Y luego en Node:

```jsx
process.env.API_KEY

```

---

### 🔄 cors
- [cors](https://github.com/expressjs/cors)

**¿Qué es?**

Un middleware que soluciona los errores de **CORS** (Cross-Origin Resource Sharing).

**¿Por qué lo usamos?**

El navegador **bloquea peticiones** del frontend hacia otros dominios (como `localhost:4000`) por razones de seguridad.

`cors()` permite decirle al navegador:

> “Tranquilo, esta app tiene permisos para hacer esta petición a mi servidor”.
> 

Sin esto, el fetch desde el navegador fallaría con un error del tipo:

---

# 🔑 Obtención de la API Key (ExchangeRate-API)

Para obtener los datos de conversión de divisas en tiempo real, este proyecto utiliza **ExchangeRate-API**, un servicio gratuito que permite realizar consultas de tipos de cambio mediante peticiones HTTP.

A continuación se muestra el proceso completo para conseguir tu propia API Key gratuita.

---

## 🧩 1. Crear un correo temporal (opcional)

Si no quieres usar tu correo personal, puedes generar uno temporal desde:

- https://temp-mail.org/es/

### 📨 Generación del correo temporal

![TempMail](frontend/img/tempmail.png)

Una vez tengas tu correo temporal, podrás usarlo para registrarte sin comprometer tu cuenta real.

---

## 📝 2. Registrarse en ExchangeRate-API
- Ve a: [https://www.exchangerate-api.com](https://www.exchangerate-api.com/)
- Haz clic en **Get Free Key**.
- Introduce el correo (real o temporal).
- Accede al panel de usuario.

Al iniciar sesión verás tu panel principal:

### 🔑 API Key obtenida en ExchangeRate-API

![API Key](frontend/img/apikey.png)

Aquí aparece tu **API Key privada**, que deberás copiar para usarla en tu backend.

---

## 📄 3. Consultar la documentación oficial

ExchangeRate-API proporciona muchos endpoints, pero el que usamos es:

```
GET https://v6.exchangerate-api.com/v6/TU-API-KEY/latest/USD

```

Este endpoint devuelve **todas las tasas de conversión con USD como base**.

### 📘 Documentación oficial del endpoint utilizado

![Documentación ExchangeRate](frontend/img/documentacion.png)


---

## 🔐 4. Guardar la API Key en variables de entorno

Una vez que tengas tu clave, **nunca la escribas directamente en el código**.

En este proyecto la guardamos en:

📄 `backend/configuracion.env`

```
PORT=4000
API_KEY="TU_API_KEY_AQUI"

```

Gracias a la librería **dotenv**, tu servidor Express puede leer esta clave de manera segura.

---

## 🎯 5. Usar la API Key desde Node.js

El backend usa esta clave para construir la URL del endpoint:

```jsx
const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${base}`;

```

Y luego hace la petición mediante **axios**:

```jsx
const respuesta = await axios.get(url);
const rate = respuesta.data.conversion_rates[target];

```

Así el frontend nunca ve tu API Key, porque pasa **por el proxy backend que hemos creado**.


## 📂 Estructura del proyecto

```bash
Proyecto Moneda/
│
├── backend/
│   ├── index2.js           # Servidor Express + lógica del proxy
│   ├── configuracion.env   # Variables de entorno (PORT, API_KEY)
│   ├── package.json        # Dependencias del backend
│   ├── package-lock.json
│   └── node_modules/       # Módulos instalados con npm
│
└── frontend/
    ├── index.html          # Interfaz de usuario
    ├── script.js           # Lógica de conversión en el cliente
    ├── style.css           # Estilos de la aplicación
    └── img/
        └── money.png       # Imagen decorativa usada en la cabecera

```

---

## ⚙️ Preparación del entorno

### 1️⃣ Requisitos previos

- Tener instalado **Node.js** (incluye `npm`)
- Tener el código en una carpeta similar a:

```bash
Proyecto Moneda/
  backend/
  frontend/

```

---

## 📦 Instalación del backend

Desde la carpeta `backend`:

```bash
cd backend
npm install

```

Esto instalará:

- `express`
- `axios`
- `cors`
- `dotenv`

Si quieres ver qué se ha instalado, puedes mirar `package.json`:

```json
"dependencies": {
  "axios": "^1.13.2",
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "express": "^5.2.1"
}

```

---

## 🔐 Configuración de variables de entorno

Dentro de `backend` hay un archivo:

`configuracion.env`

Su contenido:

```
PORT=4000
API_KEY="TU_API_KEY_AQUI"

```

- `PORT` → Puerto en el que se levanta el servidor Express.
- `API_KEY` → Clave privada de la API de ExchangeRate (no debe subirse a GitHub).


---


### 🧷 Endpoint principal

- **Ruta:** `/convert`
- **Método:** `GET`
- **Parámetros (query):**
    - `base` → moneda origen (ej: `USD`)
    - `target` → moneda destino (ej: `EUR`)

### 🔍 Ejemplo de uso

```
http://localhost:4000/convert?base=USD&target=EUR

```

Respuesta tipo:

```json
{
  "base": "USD",
  "target": "EUR",
  "rate": 0.91
}

```

---

## ▶️ Cómo ejecutar el proyecto paso a paso

### 1️⃣ Arrancar el backend

Desde la carpeta `backend`:

```bash
cd backend
node index2.js

```

Deberías ver en consola:

```bash
Servidor escuchando en http://localhost:4000

```

---

### 2️⃣ Abrir el frontend

Abre el archivo:

```bash
frontend/index.html

```

en tu navegador (doble clic o arrastrándolo al navegador).

Ahora deberías ver:

- El logo de dinero
- Selectores de moneda
- Inputs de cantidad
- El botón de “Intercambiar”
- El texto con el tipo de cambio
- El resultado de la conversión

---

## 📸 Vista principal

![Money Image](frontend/img/conversor.png)

---

## 📚 Resumen conceptual

- El **frontend** NO llama directamente a la API de ExchangeRate.
- En lugar de eso, llama a nuestro **backend**:
    
    `http://localhost:4000/convert?base=USD&target=EUR`
    
- El backend, escrito en Node + Express:
    - Lee `.env` con `dotenv` (PORT, API_KEY)
    - Llama a la API real con **Axios**
    - Procesa la respuesta y devuelve solo `{ base, target, rate }`
- Esto convierte al backend en un **servidor proxy**:
    - Protege la clave API
    - Soluciona CORS
    - Nos da control total sobre qué datos se devuelven al cliente

---

## 🧪 Comandos útiles (chuleta rápida)

```bash
# Ir al backend
cd backend

# Instalar dependencias
npm install

# Ejecutar servidor
node index2.js

# Volver a la raíz
cd ..

# Listar estructura
ls
ls backend
ls frontend

```

---

## 🖧 Explicación del Backend (index2.js)

Servidor Node.js con Express que actúa como **proxy seguro** entre el navegador y la API externa de divisas.

---

### 🧩 1. Carga de variables de entorno

```jsx
require('dotenv').config({path: 'configuracion.env'})

```

Permite leer valores como `PORT` y `API_KEY` desde el archivo `configuracion.env`, sin exponerlos en GitHub.

---

### 📦 2. Importación de dependencias

```jsx
const express = require('express');
const axios = require('axios');
const cors = require('cors');

```

- **express** → crea un servidor backend.
- **axios** → hace peticiones HTTP a la API externa.
- **cors** → permite que el frontend en `index.html` pueda comunicarse con el backend sin errores de seguridad.

---

### ⚙️ 3. Configuración del servidor

```jsx
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;
app.use(cors());

```

- Inicializa Express.
- Configura el puerto (4000).
- Activa CORS.
- Lee la API KEY desde el entorno.

---

## 🧪 4. Ruta de prueba

```jsx
app.get('/', async (req, res) => {
    res.send('Servidor Express funcionando');
});

```

Sirve solo para comprobar que el servidor ha arrancado.

---

## 🔄 5. Ruta /convert (núcleo del proyecto)

```jsx
app.get('/convert', async (req, res) => {

```

Esta es la ruta que el frontend llama para obtener el tipo de cambio.

### Parámetros recibidos:

```jsx
const base = req.query.base;
const target = req.query.target;

```

Ejemplo de llamada:

```
/convert?base=USD&target=EUR

```

### Validación:

```jsx
if (!base || !target) {
    return res.status(400).json({ error: "Debes incluir base y target" });
}

```

### Llamada a la API externa usando axios

```jsx
const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${base}`;
const respuesta = await axios.get(url);
const rate = respuesta.data.conversion_rates[target];

```

Se obtiene:

- La moneda base (`USD`)
- La moneda destino (`EUR`)
- El tipo de cambio (`0.91`, por ejemplo)

### Respuesta enviada al frontend:

```jsx
res.json({
    base,
    target,
    rate
});

```

Así el navegador recibe datos limpios y sin exponer la API KEY.

---

## ▶️ 6. Arranque del servidor

```jsx
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

```

---

## 🖥️ Explicación del Frontend (script.js)

Controla la lógica visual y las conversiones dentro de la página web.

---

### 🧩 1. Selección de elementos del DOM

```jsx
const currencyOne = document.getElementById("currency-one");
const amountOne = document.getElementById("amount-one");
const currencyTwo = document.getElementById("currency-two");
const amountTwo = document.getElementById("amount-two");
const rateText = document.getElementById("rate");
const swapBtn = document.getElementById("swap");

```

El script obtiene referencias a:

- select de moneda origen
- input de cantidad origen
- select de moneda destino
- input de cantidad convertida
- texto donde se muestra el tipo de cambio
- botón de intercambiar monedas

---

### 🔢 2. Función principal **calculate()**

```jsx
async function calculate() {
    const base = currencyOne.value;
    const target = currencyTwo.value;
    const amount = amountOne.value;

```

Obtiene la moneda origen, la destino y la cantidad introducida.

---

### Llama al backend para obtener la tasa:

```jsx
const respuesta = await fetch(`http://localhost:4000/convert?base=${base}&target=${target}`);
const datos = await respuesta.json();

```

---

### Obtiene la tasa:

```jsx
const rate = datos.rate;
rateText.innerText = `1 ${base} = ${rate} ${target}`;

```

Muestra algo como:

```
1 USD = 0.92 EUR

```

---

### Calcula la conversión real:

```jsx
amountTwo.value = (amount * rate).toFixed(2);

```

Si pones 10 USD → te muestra 9.20 EUR.

---

### 🔁 3. Función de intercambio

```jsx
swapBtn.addEventListener("click", () => {
    const temp = currencyOne.value;
    currencyOne.value = currencyTwo.value;
    currencyTwo.value = temp;

    calculate();
});

```

Intercambia monedas sin recargar la página:

USD → EUR

pasa a

EUR → USD

Y recalcula automáticamente.

---

### 🚀 4. Eventos que recalculan en tiempo real

```jsx
currencyOne.addEventListener("change", calculate);
amountOne.addEventListener("input", calculate);
currencyTwo.addEventListener("change", calculate);

```

Cualquier cambio → actualiza la conversión.

---

### ▶️ 5. Primera ejecución al cargar la página

```jsx
calculate();

```

Nada más abrir la página, ya muestra una conversión por defecto.

---

## 🏁 RESUMEN FINAL — Qué hace cada script

---

### 🟩 Backend (index2.js)

✔ Arranca un servidor Express

✔ Protege la API KEY

✔ Llama a la API real con axios

✔ Devuelve al frontend solo `{ base, target, rate }`

✔ Resuelve CORS

✔ Actúa como un **proxy seguro**

---

### 🟦 Frontend (script.js)

✔ Detecta monedas seleccionadas

✔ Envía peticiones al backend

✔ Calcula importes

✔ Actualiza la interfaz

✔ Permite intercambiar monedas

✔ Reacciona en tiempo real a cambios del usuario


---

## ✅ Posibles mejoras futuras

- Añadir **banderas** según la git commit -m "Proyecto Proxy de Conversor de Monedas"
moneda seleccionada.
- Mostrar un **historial de conversiones**.
- Dar opción de **invertir** sin botón (ej: doble clic).
- Añadir mensajes de error bonitos si la API falla.
- Desplegar el backend en un servicio como **Render / Railway / Heroku** y el frontend en **GitHub Pages**.
---



**Autor:** Alberto Jiménez

**Proyecto:** Calculadora de Intercambio de Moneda (Frontend + Backend + API externa)