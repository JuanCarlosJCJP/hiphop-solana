use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, Token, TokenAccount};

declare_id!("Tu_Program_ID_Aqui"); // Se genera al compilar

#[program]
pub mod hip_hop_store {
    use super::*;

    // Inicializa la tienda con un precio por prenda
    pub fn initialize_store(ctx: Context<InitializeStore>, price: u64) -> Result<()> {
        let store = &mut ctx.accounts.store;
        store.admin = *ctx.accounts.admin.key;
        store.item_price = price;
        Ok(())
    }

    // Proceso de compra: El usuario paga y se registra su "Colección Digital"
    pub fn purchase_item(ctx: Context<PurchaseItem>) -> Result<()> {
        let store = &ctx.accounts.store;
        
        // Transferencia de SOL del comprador al admin
        let ix = anchor_lang::solana_program::system_instruction::transfer(
            &ctx.accounts.buyer.key(),
            &store.admin,
            store.item_price,
        );
        anchor_lang::solana_program::program::invoke(
            &ix,
            &[
                ctx.accounts.buyer.to_account_info(),
                ctx.accounts.admin_account.to_account_info(),
            ],
        )?;

        msg!("¡Prenda urbana adquirida! El estilo fluye en la blockchain.");
        Ok(())
    }
}

#[account]
pub struct Store {
    pub admin: Pubkey,
    pub item_price: u64,
}

#[derive(Accounts)]
pub struct InitializeStore<'info> {
    #[account(init, payer = admin, space = 8 + 32 + 8)]
    pub store: Account<'info, Store>,
    #[account(mut)]
    pub admin: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct PurchaseItem<'info> {
    #[account(mut)]
    pub store: Account<'info, Store>,
    #[account(mut)]
    pub buyer: Signer<'info>,
    /// CHECK: Cuenta del admin que recibe los fondos
    #[account(mut)]
    pub admin_account: AccountInfo<'info>,
    pub system_program: Program<'info, System>,
}