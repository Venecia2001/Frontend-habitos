# Habitum — Frontend

Interfaz web de **Habitum** desarrollada con **React** y **Vite**, conectada a la API REST del backend para la gestión, seguimiento y visualización de hábitos.

## Tecnologías principales
- **React** + **Vite**
- **CSS modular / estilos propios** (`App.css`, `index.css`)
- **Consumo de API REST** mediante `VITE_API_URL`

## Estructura del proyecto (`src/`)
```text
src/
├── components/
│   ├── PerfilUser/           # Perfil de usuario y configuración de cuenta
│   ├── crudHabitos/          # Creación, edición y eliminación de hábitos
│   ├── estadisticas/         # Métricas y resúmenes de progreso
│   ├── footer/               # Pie de página
│   ├── formLogin/            # Formulario de inicio de sesión
│   ├── graficas/             # Visualización gráfica del rendimiento
│   ├── header/               # Cabecera y navegación superior
│   ├── interfazInicial/      # Vista principal de bienvenida / landing
│   ├── listHabitos/          # Listado y seguimiento diario de hábitos
│   ├── menuLateral/          # Menú de navegación lateral (responsive)
│   ├── panelAdministrados/   # Panel de vista para usuarios administrados
│   ├── panelControlAdmin/    # Panel de control para rol administrador
│   ├── panelUsuario/         # Dashboard principal del usuario
│   ├── protectedRuotes/      # Protección de rutas según sesión/rol
│   ├── registroUsuarios/     # Formulario de registro de nuevos usuarios
│   ├── seccionInformativa/   # Bloque de información y contexto de la app
│   ├── sesionClosed/         # Vista o manejo de sesión cerrada
│   ├── sobreNosotros/        # Sección acerca del proyecto
│   ├── tarjetaRecomendacion/ # Tarjeta de frases/recomendaciones motivacionales
│   └── utilidades/           # Funciones y componentes auxiliares
├── imagenes/                 # Recursos gráficos estáticos
├── App.jsx                   # Enrutamiento y composición principal
└── main.jsx                  # Punto de entrada de React
