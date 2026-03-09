import * as web3 from "@solana/web3.js";
import * as anchor from "@coral-xyz/anchor";
import * as anchor from "@coral-xyz/anchor";
import { IDL, HipHopStore } from "../target/types/hip_hop_store";
import type { HipHopStore } from "../target/types/hip_hop_store";

// Configure the client to use the local cluster
anchor.setProvider(anchor.AnchorProvider.env());

const program = anchor.workspace.HipHopStore as anchor.Program<HipHopStore>;


export const purchaseClothes = async (wallet: any) => {
    // 1. Configurar conexión con la red (Devnet o Mainnet)
    const connection = new anchor.web3.Connection("https://api.devnet.solana.com");
    const provider = new anchor.AnchorProvider(connection, wallet, {});
    const programId = new anchor.web3.PublicKey("TU_PROGRAM_ID");
    const program = new anchor.Program<HipHopStore>(IDL, programId, provider);

    // 2. Direcciones necesarias
    const storePublicKey = new anchor.web3.PublicKey("DIRECCION_DE_LA_CUENTA_STORE");
    const adminWallet = new anchor.web3.PublicKey("TU_WALLET_QUE_RECIBE_EL_DINERO");

    try {
        const tx = await program.methods
            .purchaseItem()
            .accounts({
                store: storePublicKey,
                buyer: wallet.publicKey,
                adminAccount: adminWallet,
                systemProgram: anchor.web3.SystemProgram.programId,
            })
            .rpc();

        console.log("¡Éxito! Tu outfit está en la blockchain. TX:", tx);
        return tx;
    } catch (err) {
        console.error("Error en la compra, tal vez no tienes suficiente SOL:", err);
    }
};