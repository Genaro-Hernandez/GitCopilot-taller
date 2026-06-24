# Design System — JWT Auth App

Sistema de diseño para la aplicación JWT Auth. Este documento define los tokens de diseño, componentes y lineamientos que deben seguirse en la implementación del frontend.

---

## Principios

- **Minimalismo** — interfaces limpias que eliminan el ruido visual.
- **Jerarquía clara** — el usuario siempre sabe qué acción tomar a continuación.
- **Accesibilidad** — cumple WCAG 2.1 nivel AA (contraste, foco, aria-labels).
- **Responsividad** — mobile-first; toda la UI se adapta desde 320 px.

---

## Colores

### Primario

| Token CSS                    | Valor     | Uso                            |
| ---------------------------- | --------- | ------------------------------ |
| `--color-primary`            | `#2563EB` | Acciones principales, enlaces  |
| `--color-primary-hover`      | `#1D4ED8` | Estado hover del botón primary |
| `--color-primary-active`     | `#1E40AF` | Estado active/pressed          |
| `--color-primary-light`      | `#DBEAFE` | Fondos sutiles, badges         |
| `--color-primary-light-hover`| `#BFDBFE` | Hover sobre fondos sutiles     |

### Semántico

| Token CSS               | Valor     | Uso               |
| ----------------------- | --------- | ----------------- |
| `--color-success`       | `#16A34A` | Confirmaciones    |
| `--color-success-bg`    | `#F0FDF4` | Fondo de alertas  |
| `--color-error`         | `#DC2626` | Errores           |
| `--color-error-bg`      | `#FEF2F2` | Fondo de errores  |
| `--color-warning`       | `#D97706` | Advertencias      |
| `--color-warning-bg`    | `#FFFBEB` | Fondo advertencia |

### Neutral

| Token CSS                 | Valor     | Uso                          |
| ------------------------- | --------- | ---------------------------- |
| `--color-text-primary`    | `#111827` | Texto principal              |
| `--color-text-secondary`  | `#6B7280` | Texto secundario, etiquetas  |
| `--color-text-disabled`   | `#9CA3AF` | Estados deshabilitados       |
| `--color-text-inverse`    | `#FFFFFF` | Texto sobre fondos oscuros   |
| `--color-bg`              | `#F3F4F6` | Fondo de página              |
| `--color-surface`         | `#FFFFFF` | Fondo de tarjetas/modales    |
| `--color-border`          | `#E5E7EB` | Bordes                       |
| `--color-border-focus`    | `#2563EB` | Anillo de foco               |

---

## Tipografía

**Familia:** `'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif`

| Token CSS          | Tamaño | Peso | Uso                         |
| ------------------ | ------ | ---- | --------------------------- |
| `--text-xs`        | 12 px  | 400  | Captions, etiquetas pequeñas|
| `--text-sm`        | 14 px  | 400  | Cuerpo pequeño, labels      |
| `--text-base`      | 16 px  | 400  | Cuerpo principal            |
| `--text-lg`        | 18 px  | 500  | Subtítulos de sección       |
| `--text-xl`        | 20 px  | 600  | Títulos de tarjeta          |
| `--text-2xl`       | 24 px  | 700  | Títulos de página           |
| `--text-3xl`       | 30 px  | 700  | Títulos héroe               |

**Pesos disponibles:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold).

---

## Espaciado

Unidad base: **4 px**.

| Token CSS     | Valor  | Uso típico                  |
| ------------- | ------ | --------------------------- |
| `--space-1`   | 4 px   | Espaciado ajustado          |
| `--space-2`   | 8 px   | Espaciado compacto          |
| `--space-3`   | 12 px  | Gap por defecto             |
| `--space-4`   | 16 px  | Espaciado estándar          |
| `--space-5`   | 20 px  | Espaciado medio             |
| `--space-6`   | 24 px  | Espaciado de sección        |
| `--space-8`   | 32 px  | Espaciado grande            |
| `--space-10`  | 40 px  | Espaciado extra grande      |
| `--space-12`  | 48 px  | Espaciado hero              |
| `--space-16`  | 64 px  | Separación entre bloques    |

---

## Bordes redondeados

| Token CSS       | Valor    | Uso                        |
| --------------- | -------- | -------------------------- |
| `--radius-sm`   | 4 px     | Elementos pequeños         |
| `--radius-md`   | 8 px     | Inputs, botones, badges    |
| `--radius-lg`   | 12 px    | Tarjetas medianas          |
| `--radius-xl`   | 16 px    | Tarjetas grandes, modales  |
| `--radius-full` | 9999 px  | Pills, avatares            |

---

## Sombras

| Token CSS      | Valor                                                                               | Uso                  |
| -------------- | ----------------------------------------------------------------------------------- | -------------------- |
| `--shadow-sm`  | `0 1px 2px rgba(0,0,0,.05)`                                                         | Elevación sutil      |
| `--shadow-md`  | `0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -1px rgba(0,0,0,.06)`                    | Tarjetas             |
| `--shadow-lg`  | `0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -2px rgba(0,0,0,.05)`                  | Modales, dropdowns   |

---

## Componentes

### Botón primario (`.btn--primary`)

- **Fondo:** `--color-primary`
- **Texto:** blanco (`--color-text-inverse`)
- **Border-radius:** `--radius-md`
- **Padding:** `10px 24px`
- **Font-weight:** 600
- **Hover:** fondo `--color-primary-hover` + `--shadow-sm`
- **Active:** fondo `--color-primary-active`
- **Foco:** outline `2px solid --color-primary`, offset `2px`
- **Disabled:** opacidad 0.5, cursor `not-allowed`

### Botón ghost (`.btn--ghost`)

- **Fondo:** transparente
- **Texto:** `--color-text-secondary`
- **Borde:** `1px solid --color-border`
- **Hover:** fondo `--color-bg`, texto `--color-text-primary`

### Campo de formulario (`.field`)

- **Borde:** `1px solid --color-border`
- **Border-radius:** `--radius-md`
- **Padding:** `10px 14px`
- **Foco:** borde `--color-border-focus`, box-shadow `0 0 0 3px --color-primary-light`
- **Error:** borde `--color-error`
- **Label:** tamaño `--text-sm`, color `--color-text-secondary`

### Tarjeta (`.card`)

- **Fondo:** `--color-surface`
- **Border-radius:** `--radius-lg`
- **Sombra:** `--shadow-md`
- **Padding:** `--space-6`

### Alerta (`.alert`)

- **Error:** fondo `--color-error-bg`, borde izquierdo `4px solid --color-error`
- **Success:** fondo `--color-success-bg`, borde izquierdo `4px solid --color-success`
- **Font-size:** `--text-sm`
- **Border-radius:** `--radius-md`
- **Padding:** `12px 16px`

---

## Layout

| Propiedad              | Valor    |
| ---------------------- | -------- |
| Ancho máximo de contenido | 1200 px |
| Padding horizontal     | `--space-6` |
| Altura del header      | 64 px    |
| Auth pages card max-width | 440 px |
| Auth pages layout      | Centrado vertical y horizontal, full-height |

---

## Transiciones

Todos los elementos interactivos usan:

```css
transition: all 0.15s ease;
```
