# Mi Horario - Organizador de Horario Semanal

**Mi Horario** es una aplicación móvil gratuita para iOS y Android que te permite organizar tu horario semanal de manera visual e intuitiva. Gestiona tus actividades por horas y días, con categorías personalizables y colores que te ayudan a identificar rápidamente tus compromisos.

## 📱 Características Principales

- ✅ **Vista de calendario semanal** - Visualiza toda tu semana de lunes a domingo
- ✅ **Bloques de tiempo flexibles** - Crea bloques de 30 minutos a varias horas
- ✅ **Categorías con colores** - 8 categorías predefinidas (Estudio, Trabajo, Ejercicio, Comida, Social, Personal, Hobby, Descanso)
- ✅ **Interfaz intuitiva** - Toca cualquier hora para crear un nuevo bloque
- ✅ **Edición fácil** - Edita o elimina bloques con un simple toque
- ✅ **Almacenamiento local** - Tus datos se guardan en tu dispositivo
- ✅ **100% offline** - No requiere conexión a internet
- ✅ **Completamente gratuita** - Sin anuncios ni compras dentro de la app

## 🎨 Screenshots

La aplicación incluye:
- Pantalla principal con vista de calendario semanal
- Formulario para agregar/editar bloques de tiempo
- Pantalla de configuración para gestionar la app

## 🛠️ Tecnologías Utilizadas

- **Expo SDK 50** - Framework principal
- **React Native** - Framework de UI móvil
- **TypeScript** - Tipado estático
- **React Native Paper** - Componentes UI Material Design
- **React Navigation** - Navegación entre pantallas
- **AsyncStorage** - Almacenamiento local persistente
- **Expo Vector Icons** - Iconos
- **DateTimePicker** - Selector de hora

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** 18 o superior ([Descargar aquí](https://nodejs.org/))
- **npm** o **yarn** (viene incluido con Node.js)
- **Expo Go** app en tu celular:
  - [Descargar para iOS (App Store)](https://apps.apple.com/app/expo-go/id982107779)
  - [Descargar para Android (Play Store)](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/DavidRozo31/App_Day_Organization.git
cd App_Day_Organization
```

### 2. Instalar dependencias

```bash
npm install
```

O si prefieres usar yarn:

```bash
yarn install
```

### 3. Iniciar el servidor de desarrollo

```bash
npx expo start
```

O simplemente:

```bash
npm start
```

## 📱 Cómo usar la app en tu celular

### Opción 1: Con Expo Go (Más fácil)

1. **Abre Expo Go** en tu celular (debes tener la app instalada)
2. **Escanea el código QR** que aparece en la terminal o en el navegador
   - En iOS: Usa la cámara nativa del celular
   - En Android: Usa el escáner QR dentro de la app Expo Go
3. **¡Listo!** La app se cargará automáticamente en tu celular

### Opción 2: Emulador (Para desarrollo)

#### Para Android:
```bash
npx expo start --android
```

#### Para iOS (solo en Mac):
```bash
npx expo start --ios
```

## 📖 Cómo usar la aplicación

### Crear un bloque de tiempo

1. **Toca el botón "+"** en la esquina inferior derecha, o
2. **Toca cualquier hora vacía** en el calendario
3. Completa el formulario:
   - Título (obligatorio)
   - Descripción (opcional)
   - Selecciona el día
   - Elige hora de inicio y fin
   - Selecciona una categoría
4. Toca **"Guardar"**

### Editar un bloque existente

1. **Toca el bloque** que deseas editar en el calendario
2. Modifica los campos que desees
3. Toca **"Guardar"** para aplicar cambios

### Eliminar un bloque

1. **Toca el bloque** que deseas eliminar
2. En el formulario de edición, toca **"Eliminar"**
3. Confirma la eliminación

### Ver configuración

1. Toca el ícono de **engranaje** en la esquina superior derecha
2. Aquí puedes:
   - Ver el rango de horas configurado
   - Ver las categorías disponibles
   - Eliminar todos los datos si lo deseas

## 🏗️ Estructura del Proyecto

```
App_Day_Organization/
├── App.tsx                          # Punto de entrada principal
├── app.json                         # Configuración de Expo
├── package.json                     # Dependencias del proyecto
├── tsconfig.json                    # Configuración de TypeScript
├── babel.config.js                  # Configuración de Babel
├── README.md                        # Este archivo
├── .gitignore                       # Archivos ignorados por Git
└── src/
    ├── screens/
    │   ├── HomeScreen.tsx          # Pantalla principal con calendario
    │   ├── AddBlockScreen.tsx      # Formulario para agregar/editar bloques
    │   └── SettingsScreen.tsx      # Pantalla de configuración
    ├── components/
    │   ├── WeekView.tsx            # Vista de calendario semanal
    │   ├── DayColumn.tsx           # Columna de día individual
    │   ├── TimeBlock.tsx           # Bloque de tiempo individual
    │   ├── TimeSlot.tsx            # Slot de hora vacío
    │   └── CategoryChip.tsx        # Chip de categoría con color
    ├── types/
    │   └── index.ts                # Definiciones de tipos TypeScript
    ├── utils/
    │   ├── timeHelpers.ts          # Funciones auxiliares de tiempo
    │   └── categories.ts           # Categorías predefinidas
    ├── storage/
    │   └── scheduleStorage.ts      # Gestión de almacenamiento con AsyncStorage
    └── theme/
        └── colors.ts               # Paleta de colores de la app
```

## 🔨 Build para Producción (Opcional)

Si deseas crear una versión instalable de la app para distribuir:

### Configurar EAS Build (primera vez)

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build para Android (APK)

```bash
eas build --platform android --profile preview
```

### Build para iOS

```bash
eas build --platform ios --profile preview
```

**Nota:** Para builds de producción necesitas una cuenta de desarrollador (Apple Developer Program para iOS).

## 🎯 Características Técnicas

- **Almacenamiento persistente**: Todos los bloques se guardan automáticamente en el dispositivo
- **Validación de conflictos**: Detecta solapamiento de bloques en el mismo horario
- **Responsive**: Funciona en diferentes tamaños de pantalla
- **Performance optimizado**: Renderizado eficiente con React.memo y useCallback
- **Experiencia nativa**: Utiliza componentes nativos para mejor rendimiento

## 🐛 Solución de Problemas

### El QR no funciona

- Asegúrate de que tu celular y computadora estén en la misma red WiFi
- Intenta usar la opción "Tunnel" en lugar de "LAN" en Expo

### Error al instalar dependencias

```bash
# Limpia cache e instala de nuevo
rm -rf node_modules
npm cache clean --force
npm install
```

### La app no se actualiza

- En Expo Go, agita el dispositivo y selecciona "Reload"
- O cierra completamente Expo Go y vuelve a escanear el QR

## 🤝 Contribuir

Las contribuciones son bienvenidas. Si deseas mejorar la app:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Es completamente gratuito para uso personal y comercial.

## 👤 Autor

**David Rozo**

- GitHub: [@DavidRozo31](https://github.com/DavidRozo31)

## ⭐ ¿Te gusta el proyecto?

Si esta app te resulta útil, ¡considera darle una estrella en GitHub! ⭐

---

**Nota**: Esta es una aplicación 100% gratuita y offline. No requiere registro, no recopila datos personales y no contiene anuncios. Todos tus datos permanecen en tu dispositivo.