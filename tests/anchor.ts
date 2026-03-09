import BN from "bn.js";
import assert from "assert";
import * as web3 from "@solana/web3.js";
import * as anchor from "@coral-xyz/anchor";
import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { HipHopStore } from "../target/types/hip_hop_store"; // Generado por Anchor
import { assert } from "chai";
import type { HipHopStore } from "../target/types/hip_hop_store";

describe("hip_hop_store", () => {
  // Configure the client to use the local cluster
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.HipHopStore as anchor.Program<HipHopStore>;
  
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.HipHopStore as Program<HipHopStore>;
  const storeAccount = anchor.web3.Keypair.generate();
  const buyer = anchor.web3.Keypair.generate();

  // Precio de la prenda: 0.5 SOL (en Lamports)
  const ITEM_PRICE = 0.5 * anchor.web3.LAMPORTS_PER_SOL;

  it("¡Inicializa la tienda de Ropa!", async () => {
    await program.methods
      .initializeStore(new anchor.BN(ITEM_PRICE))
      .accounts({
        store: storeAccount.publicKey,
        admin: provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([storeAccount])
      .rpc();

    const account = await program.account.store.fetch(storeAccount.publicKey);
    assert.ok(account.item_price.toNumber() === ITEM_PRICE);
  });

  it("Realiza una compra de un Drop exclusivo", async () => {
    // Fondos para el comprador (Airdrop en localnet)
    const signature = await provider.connection.requestAirdrop(buyer.publicKey, 2 * anchor.web3.LAMPORTS_PER_SOL);
    await provider.connection.confirmTransaction(signature);

    await program.methods
      .purchaseItem()
      .accounts({
        store: storeAccount.publicKey,
        buyer: buyer.publicKey,
        adminAccount: provider.wallet.publicKey, // El admin recibe el SOL
        systemProgram