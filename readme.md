# 🍔 Alesha Food Web Application

## 🚀 Descripción
Alesha Food es una aplicación web moderna desarrollada con React y TypeScript que permite a los usuarios explorar un menú digital, agregar productos a un carrito y finalizar su pedido a través de WhatsApp.

El proyecto está diseñado como un **MVP escalable**, enfocado en maximizar la conversión sin necesidad de backend complejo.

---

## 🎯 Objetivo

Proporcionar una solución rápida, eficiente y fácil de implementar para restaurantes que desean:

- Mostrar su menú online
- Recibir pedidos sin desarrollar backend
- Vender directamente mediante WhatsApp

---

## 🧠 Arquitectura

El proyecto sigue una arquitectura modular basada en componentes:

```
src/
 ├── components/   # Componentes reutilizables UI
 ├── pages/        # Vistas principales (routing)
 ├── hooks/        # Lógica reutilizable
 ├── store/        # Estado global (Zustand)
 ├── data/         # Datos estáticos (menú)
 ├── types/        # Tipado TypeScript
 ├── utils/        # Funciones auxiliares
```

### Principios aplicados
- Separation of Concerns
- Component-Based Design
- Custom Hooks Pattern
- Estado global eficiente con Zustand

---

## 🛠️ Tecnologías

- React
- TypeScript
- Vite
- Zustand
- React Router
- Tailwind CSS

---

## 🔄 Flujo de la Aplicación

1. El usuario accede al sitio
2. Explora el menú de productos
3. Agrega productos al carrito
4. Ingresa sus datos en checkout
5. Se genera automáticamente un mensaje
6. Se abre WhatsApp con el pedido listo

---

## 💬 Integración con WhatsApp

El sistema genera un mensaje estructurado que incluye:

- Datos del cliente
- Lista de productos
- Total del pedido

Esto permite cerrar ventas sin necesidad de pasarelas de pago.

---

## 🧩 Estado Global (Zustand)

El carrito de compras se gestiona mediante Zustand, permitiendo:

- Agregar/eliminar productos
- Actualizar cantidades
- Calcular totales
- Persistencia en sessionStorage

---

## ⚡ Características Clave

- Interfaz rápida y responsive
- Arquitectura escalable
- Código tipado y mantenible
- Flujo de compra optimizado
- Integración directa con WhatsApp

---

## ⚠️ Limitaciones

- No cuenta con backend
- Datos del menú son estáticos
- No hay sistema de autenticación
- No incluye pagos en línea

---

## 🚀 Posibles Mejoras

- Integración con API backend
- Sistema de pagos (Stripe / MercadoPago)
- Panel de administración
- Autenticación de usuarios
- Migración a Next.js para SSR y SEO

---

## 🧪 Instalación y Ejecución

```bash
# Clonar repositorio
git clone <repo-url>

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build de producción
npm run build
```

---

## 📈 Escalabilidad

El proyecto está preparado para evolucionar hacia:

- Plataforma SaaS para restaurantes
- Sistema multi-sucursal
- Gestión de pedidos en tiempo real

---

## 📄 Licencia y Disponibilidad

Este proyecto es **propiedad de su autor** y forma parte de un desarrollo real orientado a negocio.

Actualmente se encuentra **publicado de forma temporal** con fines de:

- Mostrar la solución
- Compartir el enfoque técnico
- Servir como referencia para otros desarrolladores o negocios

⚠️ **Importante:**
Este repositorio será convertido a **privado en el futuro**, ya que forma parte de un producto propio.

Se permite su visualización y aprendizaje, pero no su uso comercial directo sin autorización del autor.

---

## 👨‍💻 Autor

**Peter Alessandro Sandoval Piña**  
Alias: **PeterCoder**

Desarrollador enfocado en construir soluciones modernas, escalables y orientadas a negocio, con especial interés en arquitectura frontend, optimización de rendimiento y experiencias de usuario centradas en conversión.

---

## 🌍 Contexto del Proyecto

Alesha Food nace como una solución práctica para un problema real en muchos restaurantes pequeños y medianos: la falta de herramientas digitales simples para vender online sin alta inversión técnica.

En lugar de depender de:
- Sistemas complejos
- Aplicaciones costosas
- Infraestructura backend

El proyecto propone un enfoque más eficiente:

> **Convertir una web en un canal directo de ventas usando WhatsApp como motor principal de conversión.**

Este enfoque reduce fricción, acelera la implementación y permite validar modelos de negocio rápidamente.

---

## 🧠 Enfoque Técnico y Filosofía

Este proyecto no es solo una web, es un **MVP estratégico** diseñado bajo principios clave:

### 1. Simplicidad funcional
Eliminar todo lo innecesario para centrarse en vender.

### 2. Escalabilidad progresiva
Comenzar sin backend, pero con una arquitectura lista para crecer.

### 3. Conversión sobre complejidad
Cada decisión técnica está orientada a mejorar el flujo de compra.

### 4. Bajo costo de adopción
Ideal para negocios que recién empiezan en digital.

---

## 🔮 Visión a Futuro

Alesha Food puede evolucionar hacia:

- Plataforma SaaS para restaurantes
- Sistema de pedidos centralizado
- Integración con pagos digitales
- Panel administrativo completo
- Analítica de ventas y comportamiento

---

## 🏁 Conclusión

Alesha Food Web Application representa una solución moderna, eficiente y estratégicamente pensada para el comercio digital en restaurantes, combinando buenas prácticas de desarrollo con una visión clara de negocio.

Es un punto de partida sólido para construir productos reales con impacto en el mercado.

