# Amapola - Catalogo de joyeria
Esta app es un catalogo simple para mostrar productos de joyeria y tomar pedidos por WhatsApp.
## Como funciona
1. La pagina muestra los productos del catalogo.
2. La persona puede buscar por nombre o filtrar por categoria.
3. Puede entrar al detalle de cada producto.
4. Puede agregar productos al carrito.
5. Desde el carrito se arma un mensaje listo para enviar por WhatsApp.
## Donde cambiar los productos
Los productos se cargan desde este archivo:
`public/data/productos.json`
Ahi podes cambiar:
- `name`: nombre del producto
- `price`: precio
- `category`: categoria
- `image`: imagen del producto
- `shortDescription`: descripcion corta
- `description`: descripcion completa
- `featured`: si queres marcarlo como destacado
## Donde cambiar la info del negocio
La configuracion general esta en:
`src/app/app.settings.ts`
Ahi podes cambiar:
- nombre de la tienda
- frase descriptiva
- numero de WhatsApp
- Instagram
- ubicacion
- texto de envios
## Donde estan las imagenes de marca
Las imagenes del logo y referencias estan en:
`public/brand/`
## Como probar la app
1. Abri una terminal en la carpeta del proyecto
2. Ejecuta:
```bash
npm start
3. Despues abri en el navegador la direccion que te muestre Angular, normalmente:
http://localhost:4200
Como generar la version final
npm run build
La version lista para publicar queda en:
dist/catalogo/
Nota importante
Si cambias el archivo productos.json, la pagina va a mostrar esos nuevos productos automaticamente cuando vuelvas a abrir o recargar la app.