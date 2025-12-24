# n8n-nodes-sunat-peru

![SUNAT Perú](https://img.shields.io/badge/SUNAT-Perú-D91023)
![n8n](https://img.shields.io/badge/n8n-community--node-ff6d5a)
![License](https://img.shields.io/badge/license-MIT-blue)

Nodo n8n para integración con **SUNAT Perú** (Superintendencia Nacional de Aduanas y de Administración Tributaria).

## 🚀 Funcionalidades

### RUC/DNI (Registro Único de Contribuyentes)
- ✅ **Validar RUC** - Verifica formato y dígito verificador (11 dígitos)
- ✅ **Validar DNI** - Verifica formato (8 dígitos)
- ✅ **Formatear RUC** - Limpia y normaliza
- ✅ **Consultar RUC** - Obtiene razón social (API pública)

### Indicadores Económicos (BCRP/SUNAT)
- 💵 **Tipo de Cambio** - Dólar compra/venta SBS
- 📊 **Valor UIT** - Unidad Impositiva Tributaria
- 🔄 **Convertir UIT ↔ Soles**

### Emisión Factura Electrónica (requiere proveedor)
- 📄 **Factura** - 01
- 📄 **Boleta de Venta** - 03
- 📄 **Nota de Crédito** - 07
- 📄 **Nota de Débito** - 08

## 📦 Instalación

### En n8n (recomendado)
1. Ve a **Settings** → **Community Nodes**
2. Clic en **Install**
3. Escribe: `n8n-nodes-sunat-peru`
4. Clic en **Install**

### Via npm
```bash
npm install n8n-nodes-sunat-peru
```

## ⚙️ Configuración

### Sin credenciales (funciones locales)
Las siguientes funciones NO requieren credenciales:
- Validar/formatear RUC/DNI
- Tipo de cambio (API pública)
- Valor UIT
- Conversiones

### Con credenciales (emisión facturas)
Para emitir facturas electrónicas necesitas:
- **Nubefact** - https://nubefact.com
- **Efact** - https://efact.pe

## 📋 Ejemplos de Uso

### Validar RUC
```
Recurso: RUC/DNI
Operación: Validar RUC
RUC: 20123456789
```

### Obtener tipo de cambio
```
Recurso: Indicadores
Operación: Tipo de Cambio
```

### Convertir UIT a Soles
```
Recurso: Indicadores
Operación: UIT a Soles
Monto UIT: 10
```

## 📊 Tipos de Comprobante

| Código | Tipo | Descripción |
|--------|------|-------------|
| 01 | Factura | Para empresas con RUC |
| 03 | Boleta | Para consumidor final |
| 07 | Nota Crédito | Anula/modifica factura |
| 08 | Nota Débito | Cargo adicional |

## 🔗 APIs Utilizadas

- **SUNAT** - Consulta RUC (pública)
- **SBS** - Tipo de cambio oficial
- **Nubefact / Efact** - Emisión facturas (requiere cuenta)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor abre un issue o pull request.

## 📄 Licencia

MIT © Manuel Reyes Bravo
