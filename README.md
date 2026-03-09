🧢 BLOCK-STREET: The Phygital Hip-Hop Drop
BLOCK-STREET es un ecosistema de moda urbana sobre la blockchain de Solana. No solo vendemos ropa; vendemos propiedad digital. Cada prenda física está vinculada a un smart contract que garantiza autenticidad, exclusividad y acceso a la comunidad.

🚀 Concepto del Negocio
Proof of Drip: Cada compra física genera un NFT de "Certificado de Autenticidad".

Solana Pay Integration: Pagos rápidos en SOL o USDC con comisiones mínimas.

Governance ($STREET): Los dueños de las prendas más raras deciden el diseño de la próxima temporada.

🛠️ Stack Tecnológico
Blockchain: Solana (Mainnet-beta / Devnet).

Smart Contracts: Anchor Framework (Rust).

Frontend: React.js + Solana Wallet Adapter.

Storage: Arweave (vía Metaplex) para los metadatos de las prendas.

📂 Estructura del Proyecto
/programs: Contiene el contrato inteligente en Rust. Maneja la lógica de ventas y administración.

/tests: Pruebas automatizadas en TypeScript para asegurar que el flujo de fondos es correcto.

/client: Ejemplo de integración con el frontend para conectar Phantom Wallet.

⚙️ Instalación y Configuración
1. Requisitos Previos
Asegúrate de tener instalado:

Rust

Solana CLI

Anchor Version Manager (AVM)

2. Clonar y Compilar
Bash
# Clonar el repo
git clone https://github.com/tu-usuario/block-street.git
cd block-street

# Instalar dependencias
yarn install

# Compilar el Smart Contract
anchor build
3. Ejecutar Tests
Para verificar que la lógica de la tienda funciona (localnet):

Bash
anchor test
📜 Lógica del Contrato (Snippet)
El contrato permite:

InitializeStore: Configurar el precio de salida de los "Drops".

PurchaseItem: Procesar el pago instantáneo del cliente al admin.

[!TIP]
Pro-Tip: Antes de hacer el deploy a Mainnet, asegúrate de cambiar el Program_ID en el archivo lib.rs después de tu primer anchor keys list.

🎨 Metadatos de la Ropa (NFT)
Cada prenda incluye atributos en su metadata como:

Rarity: (Common, Rare, Legendary).

Size: (S, M, L, XL).

Collection: "Genesis Drop 2026".

🤝 Contribuir
Si eres diseñador 3D o desarrollador Rust y quieres sumarte al crew:

Haz un Fork del proyecto.

Crea una rama para tu "estilo" (git checkout -b feature/nuevo-diseño).

Envía un Pull Request.

📄 Licencia
Este proyecto es Open Source. Úsalo para revolucionar la moda urbana.
